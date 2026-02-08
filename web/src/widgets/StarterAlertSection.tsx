import { Alert } from "@openai/apps-sdk-ui/components/Alert";
import { Badge } from "@openai/apps-sdk-ui/components/Badge";
import { Button, ButtonLink } from "@openai/apps-sdk-ui/components/Button";
import { Plus } from "@openai/apps-sdk-ui/components/Icon";

export interface StarterAlertSectionProps {
  title: string;
  description: string;
}

export function StarterAlertSection({
  title,
  description,
}: StarterAlertSectionProps) {
  return (
    <Alert
      color="info"
      variant="soft"
      title={
        <>
          <Badge variant="outline">Starter Template</Badge> {title}
        </>
      }
      description={description}
      actionsPlacement="bottom"
      actions={
        <>
          <Button
            color="primary"
            size="sm"
            onClick={() => {
              // Placeholder action
            }}
          >
            <Plus />
            Add Widget
          </Button>{" "}
          <ButtonLink
            href="https://docs.skybridge.tech"
            target="_blank"
            rel="noreferrer"
            color="secondary"
            variant="outline"
            size="sm"
          >
            Skybridge Docs
          </ButtonLink>
        </>
      }
    />
  );
}
