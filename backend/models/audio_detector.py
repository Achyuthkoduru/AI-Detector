import os
import torch
import torch.nn as nn
from transformers import Wav2Vec2Model


class AudioDeepfakeDetector(nn.Module):
    def __init__(
        self,
        model_name: str = "facebook/wav2vec2-base",
        weights_path: str | None = None,
    ):
        super().__init__()
        self.wav2vec = Wav2Vec2Model.from_pretrained(model_name)
        self.wav2vec.feature_extractor._freeze_parameters()

        hidden_size = self.wav2vec.config.hidden_size
        self.classifier = nn.Sequential(
            nn.Linear(hidden_size, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, 1),
        )

        if weights_path and os.path.exists(weights_path):
            state_dict = torch.load(weights_path, map_location="cpu", weights_only=True)
            self.load_state_dict(state_dict)

    def forward(self, input_values: torch.Tensor) -> torch.Tensor:
        # input_values shape: (Batch, Samples) at 16kHz
        outputs = self.wav2vec(input_values)
        pooled = torch.mean(outputs.last_hidden_state, dim=1)
        return self.classifier(pooled)