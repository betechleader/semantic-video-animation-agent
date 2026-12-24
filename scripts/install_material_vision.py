"""Opt-in setup only. The task worker never downloads models."""
import hashlib
from pathlib import Path
from tempfile import NamedTemporaryFile

import requests

REVISION = "6b7c523703ae26e39be4b03774966f8571c7f523"
BASE = f"https://huggingface.co/Xenova/clip-vit-base-patch32/resolve/{REVISION}/"
DESTINATION = Path(__file__).resolve().parents[1] / "storage" / "models" / "clip-vit-base-patch32"
FILES = {
    "tokenizer.json": "f7f3b7af117d467b58374797691a6438d3e6b9e9cef800dfd5dced7f697a90cd",
    "onnx/vision_model_quantized.onnx": "583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299",
    "onnx/text_model_quantized.onnx": "73baab855d406190da9faa498cfedf65f15cf309f4cc7385b7b032e6d08e5c3a",
}


def install() -> None:
    DESTINATION.mkdir(exist_ok=True, parents=True)
    for name, expected in FILES.items():
        target = DESTINATION / Path(name).name
        if target.is_file() and hashlib.sha256(target.read_bytes()).hexdigest() == expected:
            print("Verified", target.name)
            continue
        print("Downloading", target.name, flush=True)
        digest = hashlib.sha256()
        with NamedTemporaryFile(dir=DESTINATION, delete=False) as stream:
            temp = Path(stream.name)
        try:
            with requests.get(BASE + name, timeout=(15, 90), stream=True) as response, temp.open("wb") as output:
                response.raise_for_status()
                for chunk in response.iter_content(1024 * 256):
                    digest.update(chunk)
                    output.write(chunk)
            if digest.hexdigest() != expected:
                raise ValueError(f"Checksum mismatch for {name}")
            temp.replace(target)
        finally:
            temp.unlink(missing_ok=True)


if __name__ == "__main__":
    install()
