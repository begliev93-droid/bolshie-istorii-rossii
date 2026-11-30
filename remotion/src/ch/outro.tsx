import React from 'react';
import {Stage, Paper} from '../lib/scenes';
import {Title, Hand} from '../lib/ui';
import {C} from '../lib/theme';
export const Outro: React.FC = () => (
  <Stage><Paper />
    <Title text="Большие истории России" y={420} size={110} color={C.red} />
    <Hand text="Изображения, анимация и голос созданы с помощью ИИ." y={600} size={64} at={6} />
    <Hand text="Факты сверены по источникам — список в описании." y={680} size={56} at={10} />
  </Stage>
);
