import Section from "./Section";
import Tabs from "./Tabs";

export default function TabsComponent() {
  return (
    <Section title="Tabs Component">
      <Tabs buttons={["Home", "Profile", "Settings"]}>
        <div>Welcome to Home!</div>
        <div>Your Profile Information</div>
        <div>Adjust your Settings here</div>
      </Tabs>
    </Section>
  );
}
