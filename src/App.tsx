import { FormBox } from "compositions";
import { Flex, FlexItem, Section } from "layout";
import {
  Button,
  ButtonGroup,
  IconButton,
  InputField,
  Logo,
  Navigation,
  NavigationPill,
  TextLink,
  TextLinkList,
  TextListItem,
  TextStrong,
  TextSubtitle,
  TextTitleHero,
  TextareaField,
} from "primitives";
import {
  IconInstagram,
  IconLinkedin,
  IconMenu,
  IconTwitter,
  IconYoutube,
} from "icons";

const navItems = [
  "Products",
  "Solutions",
  "Community",
  "Resources",
  "Pricing",
  "Contact",
];

const footerGroups = [
  {
    title: "Use cases",
    items: [
      "UI design",
      "UX design",
      "Wireframing",
      "Diagramming",
      "Brainstorming",
      "Online whiteboard",
      "Team collaboration",
    ],
  },
  {
    title: "Explore",
    items: [
      "Design",
      "Prototyping",
      "Development features",
      "Design systems",
      "Collaboration features",
      "Design process",
      "FigJam",
    ],
  },
  {
    title: "Resources",
    items: [
      "Blog",
      "Best practices",
      "Colors",
      "Color wheel",
      "Support",
      "Developers",
      "Resource library",
    ],
  },
];

function AppHeader() {
  return (
    <Section
      className="site-header"
      elementType="header"
      padding="600"
      variant="stroke"
    >
      <Flex container alignPrimary="space-between" alignSecondary="center">
        <Logo href="#" />

        <Navigation className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <NavigationPill
              href="#"
              key={item}
              isSelected={item === "Products"}
            >
              {item}
            </NavigationPill>
          ))}
        </Navigation>

        <ButtonGroup className="header-actions">
          <Button href="#" size="small" variant="neutral">
            Sign in
          </Button>
          <Button href="#" size="small">
            Register
          </Button>
        </ButtonGroup>

        <IconButton
          className="mobile-menu-button"
          aria-label="Open navigation menu"
          variant="subtle"
        >
          <IconMenu />
        </IconButton>
      </Flex>
    </Section>
  );
}

function ContactForm() {
  return (
    <FormBox
      className="contact-form"
      onSubmit={(event) => event.preventDefault()}
    >
      <InputField label="Name" placeholder="Value" name="name" />
      <InputField label="Surname" placeholder="Value" name="surname" />
      <InputField label="Email" placeholder="Value" name="email" type="email" />
      <TextareaField
        label="Message"
        placeholder="Value"
        name="message"
        isResizable={false}
      />
      <Button type="submit">Submit</Button>
    </FormBox>
  );
}

function SocialLinks() {
  return (
    <ButtonGroup className="social-links">
      <IconButton variant="subtle" aria-label="X" href="#">
        <IconTwitter />
      </IconButton>
      <IconButton variant="subtle" aria-label="Instagram" href="#">
        <IconInstagram />
      </IconButton>
      <IconButton variant="subtle" aria-label="YouTube" href="#">
        <IconYoutube />
      </IconButton>
      <IconButton variant="subtle" aria-label="LinkedIn" href="#">
        <IconLinkedin />
      </IconButton>
    </ButtonGroup>
  );
}

function FooterColumn({ title, items }: (typeof footerGroups)[number]) {
  return (
    <TextLinkList title={<TextStrong>{title}</TextStrong>}>
      {items.map((item) => (
        <TextListItem key={item}>
          <TextLink href="#">{item}</TextLink>
        </TextListItem>
      ))}
    </TextLinkList>
  );
}

function AppFooter() {
  return (
    <Section
      className="site-footer"
      elementType="footer"
      paddingTop="1600"
      paddingBottom="4000"
      variant="brand"
    >
      <Flex container className="footer-layout" gap="1200">
        <FlexItem size="minor">
          <Flex direction="column" gap="600" alignSecondary="start">
            <Logo href="#" />
            <SocialLinks />
          </Flex>
        </FlexItem>

        {footerGroups.map((group) => (
          <FlexItem key={group.title} size="fill">
            <FooterColumn {...group} />
          </FlexItem>
        ))}
      </Flex>
    </Section>
  );
}

function App() {
  return (
    <main className="contact-page">
      <AppHeader />

      <Section className="contact-hero" padding="4000" variant="subtle">
        <Flex
          container
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          gap="600"
        >
          <Flex direction="column" alignSecondary="center" gap="100">
            <TextTitleHero>Title</TextTitleHero>
            <TextSubtitle>Subtitle</TextSubtitle>
          </Flex>

          <ContactForm />
        </Flex>
      </Section>

      <AppFooter />
    </main>
  );
}

export default App;
