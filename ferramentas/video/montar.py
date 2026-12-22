#!/usr/bin/env python3
"""Monta o vídeo da Vaga Lock (seção "A peça em ação" do site).

Junta os planos do Higgsfield, compõe a trilha em código (sem direito autoral),
com um impacto em cada corte e o estalo do cadeado, e fecha com o cartão do logo.

Uso, da raiz do repositório:
    python3 ferramentas/video/montar.py

Gera:
    previas/vaga-lock-cinematico.mp4               1920x1080, o original
    site/media/vaga-lock-cinematico.mp4            1280x720, o do site
    site/media/vaga-lock-cinematico.jpg            capa do vídeo no site
    site/media/vaga-lock-cinematico-quadrado.mp4   720x720, o do celular
    site/media/vaga-lock-cinematico-quadrado.jpg   capa do vídeo no celular

Precisa de python3 com numpy e de ffmpeg.
"""
import os
import subprocess
import tempfile
import wave

import numpy as np

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CLIPES = os.path.join(RAIZ, "previas", "higgsfield", "clipes")
CARTAO = os.path.join(RAIZ, "ferramentas", "video", "cartao-logo.png")

# Cada plano: arquivo, de (s), até (s), ajuste de enquadramento (filtro do ffmpeg, ou None).
PLANOS = [
    ("plano-1.mp4", 0.0, 5.0, None),   # deitada na garagem, sem cadeado
    ("plano-2.mp4", 0.0, 5.0, None),   # o arco levanta e a haste vem junto, presa no garfo
    ("plano-3.mp4", 1.5, 5.0, None),   # a haste presa no garfo; o começo, em que ela entra por baixo, fica de fora
    # A mão fecha o cadeado. O zoom de 3% faz o último quadro bater com o primeiro do plano 5.
    ("plano-4.mp4", 0.0, 4.25, "scale=1318:742:flags=lanczos,crop=1280:720:8:0"),
    ("plano-5.mp4", 0.0, 121 / 24, None),  # a câmera se afasta e mostra a trava armada
]
FUSAO_4_5 = 0.25        # o 4 passa para o 5 numa fusão curta: é o mesmo quadro, a câmera só começa a se afastar
ESTALO_NO_PLANO_4 = 2.21  # segundos depois do começo do plano 4 em que o cadeado fecha
DURACAO_CARTAO = 3.0
FPS = 24


def tempos():
    """Devolve os cortes secos, o começo do cartão, o estalo e a duração total."""
    t, cortes, inicio = 0.0, [], []
    for i, (_, de, ate, _) in enumerate(PLANOS):
        if i == 4:
            t -= FUSAO_4_5
        inicio.append(t)
        t += ate - de
        if i < 3:
            cortes.append(round(t, 3))  # 1→2, 2→3, 3→4 (o 4→5 é fusão, sem impacto)
    cartao = round(t, 3)
    estalo = round(inicio[3] + ESTALO_NO_PLANO_4, 3)
    return cortes, cartao, estalo, round(cartao + DURACAO_CARTAO, 3)


def compor_trilha(caminho, cortes, cartao, estalo, total):
    """Grave contínuo, batida de coração, impacto metálico nos cortes, estalo do cadeado e subida até o logo."""
    sr = 48000
    n = int(sr * (total + 0.2))
    t = np.arange(n) / sr
    rng = np.random.default_rng(7)
    out = np.zeros(n)

    drone = (np.sin(2 * np.pi * 41.2 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t + 0.3)
             + 0.25 * np.sin(2 * np.pi * 61.7 * t)) * 0.22
    drone *= np.clip(t / 3, 0, 1) * (0.55 + 0.45 * np.clip(t / (cartao - 1), 0, 1))
    depois = t > cartao
    drone[depois] *= np.exp(-(t[depois] - cartao) / 1.2)
    out += drone

    batida = 60 / 90
    for k in np.arange(2.0, cartao - 0.2, batida):
        s = int(k * sr)
        L = int(0.5 * sr)
        x = np.arange(L) / sr
        f = 55 * np.exp(-x * 18) + 38
        bumbo = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-x * 7) * 0.6 * (0.5 + 0.5 * min(k / (cartao - 5), 1))
        out[s:s + L] += bumbo[:n - s]

    def impacto(em, ganho):
        L = int(2.5 * sr)
        x = np.arange(L) / sr
        s = int(em * sr)
        sinal = np.zeros(L)
        for fr, amp, dec in [(523, 0.5, 1.2), (1290, 0.35, 0.7), (2210, 0.25, 0.4), (3400, 0.15, 0.25)]:
            sinal += amp * np.sin(2 * np.pi * fr * x + rng.random() * 6) * np.exp(-x / dec)
        sinal += rng.normal(0, 1, L) * np.exp(-x * 40) * 0.6
        sinal += np.sin(2 * np.pi * 48 * x) * np.exp(-x * 2.5) * 1.2
        out[s:s + L] += (sinal * 0.35 * ganho)[:n - s]

    for c in cortes:
        impacto(c, 0.8)
    impacto(cartao, 1.4)

    s = int(estalo * sr)
    L = int(0.12 * sr)
    x = np.arange(L) / sr
    out[s:s + L] += (rng.normal(0, 1, L) * np.exp(-x * 90) + np.sin(2 * np.pi * 3100 * x) * np.exp(-x * 60)) * 0.5

    sobe = (t > cartao - 4) & (t < cartao)
    x = t[sobe] - (cartao - 4)
    out[sobe] += rng.normal(0, 1, sobe.sum()) * (x / 4) ** 2 * 0.18 * np.sin(2 * np.pi * (200 + 400 * x) * x) ** 2

    d = int(0.23 * sr)
    eco = np.zeros(n)
    eco[d:] = out[:-d] * 0.3
    out += eco
    out /= np.max(np.abs(out)) * 1.12
    estereo = np.stack([out, np.roll(out, int(0.004 * sr))], 1)
    with wave.open(caminho, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((estereo * 32767).astype("<i2").tobytes())


def rodar(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def montar(trilha, saida, total):
    entradas, partes = [], []
    for i, (arquivo, de, ate, ajuste) in enumerate(PLANOS):
        entradas += ["-i", os.path.join(CLIPES, arquivo)]
        filtro = f"[{i}:v]trim={de}:{ate},setpts=PTS-STARTPTS,fps={FPS},"
        if ajuste:
            filtro += f"scale=1280:720:flags=lanczos,{ajuste},"
        filtro += f"scale=1920:1080:flags=lanczos,setsar=1,format=yuv420p,settb=AVTB[v{i}]"
        partes.append(filtro)
    n = len(PLANOS)
    entradas += ["-loop", "1", "-t", str(DURACAO_CARTAO), "-i", CARTAO, "-i", trilha]
    d4 = PLANOS[3][2] - PLANOS[3][1]
    partes.append(f"[v3][v4]xfade=transition=fade:duration={FUSAO_4_5}:offset={d4 - FUSAO_4_5:.3f}[v34]")
    partes.append("[v0][v1][v2][v34]concat=n=4:v=1:a=0,eq=contrast=1.05:saturation=1.08,vignette=PI/5,format=yuv420p[filme]")
    partes.append(f"[{n}:v]fps={FPS},scale=1920:1080,setsar=1,format=yuv420p,settb=AVTB,fade=t=in:st=0:d=0.5[cartao]")
    partes.append(f"[filme][cartao]concat=n=2:v=1:a=0,fade=t=in:st=0:d=0.6,fade=t=out:st={total - 0.6:.3f}:d=0.6[v]")
    partes.append(f"[{n + 1}:a]atrim=0:{total},afade=t=out:st={total - 1.5:.3f}:d=1.5[a]")
    rodar(*entradas, "-filter_complex", ";".join(partes), "-map", "[v]", "-map", "[a]",
          "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-c:a", "aac", "-b:a", "192k",
          "-movflags", "+faststart", saida)


def main():
    cortes, cartao, estalo, total = tempos()
    print(f"cortes {cortes}, estalo {estalo} s, logo {cartao} s, total {total} s")
    original = os.path.join(RAIZ, "previas", "vaga-lock-cinematico.mp4")
    media = os.path.join(RAIZ, "site", "media")
    with tempfile.TemporaryDirectory() as tmp:
        trilha = os.path.join(tmp, "trilha.wav")
        compor_trilha(trilha, cortes, cartao, estalo, total)
        montar(trilha, original, total)
    capa = "7.5"  # o arco levantando
    rodar("-i", original, "-vf", "scale=1280:-2", "-c:v", "libx264", "-preset", "slow", "-crf", "25",
          "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", os.path.join(media, "vaga-lock-cinematico.mp4"))
    rodar("-ss", capa, "-i", original, "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "3",
          os.path.join(media, "vaga-lock-cinematico.jpg"))
    quadrado = "crop=1080:1080:420:0,scale=720:720"
    rodar("-i", original, "-vf", quadrado, "-c:v", "libx264", "-preset", "slow", "-crf", "26",
          "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", os.path.join(media, "vaga-lock-cinematico-quadrado.mp4"))
    rodar("-ss", capa, "-i", original, "-frames:v", "1", "-vf", quadrado, "-q:v", "4",
          os.path.join(media, "vaga-lock-cinematico-quadrado.jpg"))
    print("pronto")


if __name__ == "__main__":
    main()
