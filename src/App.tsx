import { Flex, FlexItem, Section } from "layout";
import { Button, ButtonGroup, Tag, Text, TextSmall, TextTitlePage } from "primitives";

const metrics = [
  { label: "Open tasks", value: "24" },
  { label: "Ship risk", value: "Low" },
  { label: "Coverage", value: "82%" },
];

function App() {
  return (
    <main>
      <Section variant="subtle" padding="1200">
        <Flex container direction="column" gap="800">
          <Flex direction="column" gap="300">
            <Tag variant="secondary">SDS benchmark target</Tag>
            <TextTitlePage>Campaign operations console</TextTitlePage>
            <Text>
              A compact target app wired to the local SDS repository for
              design-system adoption benchmarking.
            </Text>
          </Flex>

          <ButtonGroup>
            <Button onPress={() => {}}>Create campaign</Button>
            <Button variant="neutral" onPress={() => {}}>
              Review queue
            </Button>
          </ButtonGroup>
        </Flex>
      </Section>

      <Section variant="stroke" padding="800">
        <Flex container gap="600" wrap>
          {metrics.map((metric) => (
            <FlexItem key={metric.label} size="fill">
              <div className="metric-panel">
                <TextSmall>{metric.label}</TextSmall>
                <strong>{metric.value}</strong>
              </div>
            </FlexItem>
          ))}
        </Flex>
      </Section>
    </main>
  );
}

export default App;
