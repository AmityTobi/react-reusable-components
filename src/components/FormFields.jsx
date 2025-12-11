import Section from "./Section";
import FormField from "./FormField";

export default function FormFields() {
  return (
    <Section title="Form Fields">
      <FormField label="Name" type="text" placeholder="Enter your name" />
      <FormField label="Bio" richText placeholder="Write your bio..." />
      <FormField
        label="Email"
        type="email"
        required
        placeholder="you@example.com"
      />
    </Section>
  );
}
