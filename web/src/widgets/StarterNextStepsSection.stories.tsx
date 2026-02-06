import type { Meta, StoryObj } from "@storybook/react";
import { StarterNextStepsSection } from "./StarterNextStepsSection";

const meta = {
  title: "Widgets/StarterNextStepsSection",
  component: StarterNextStepsSection,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof StarterNextStepsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
