import { Button } from "@openai/apps-sdk-ui/components/Button";
import { EmptyMessage } from "@openai/apps-sdk-ui/components/EmptyMessage";
import { Search } from "@openai/apps-sdk-ui/components/Icon";

export function StarterNextStepsSection() {
  return (
    <EmptyMessage fill="none">
      <EmptyMessage.Icon>
        <Search />
      </EmptyMessage.Icon>
      <EmptyMessage.Title>What to customize first</EmptyMessage.Title>
      <EmptyMessage.Description>
        Add your own widget files in <code>web/src/widgets/</code>, then register them in{" "}
        <code>server/src/server.ts</code>.
      </EmptyMessage.Description>
      <EmptyMessage.ActionRow>
        <Button
          color="secondary"
          variant="outline"
          size="sm"
          onClick={() => {
            // Placeholder action
          }}
        >
          Review Starter Files
        </Button>
      </EmptyMessage.ActionRow>
    </EmptyMessage>
  );
}
