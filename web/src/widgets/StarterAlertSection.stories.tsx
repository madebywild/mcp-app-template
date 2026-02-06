import type { Meta, StoryObj } from "@storybook/react";
import { StarterAlertSection } from "./StarterAlertSection";

const meta = {
  title: "Widgets/StarterAlertSection",
  component: StarterAlertSection,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof StarterAlertSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "MCP App Starter",
    description:
      "A neutral foundation for building ChatGPT Apps with Skybridge, Tailwind, and Storybook.",
  },
};
