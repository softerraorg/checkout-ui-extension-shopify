import {
  reactExtension,
  BlockStack,
  Text,
  InlineStack,
} from "@shopify/ui-extensions-react/checkout";


// Multiple extension targets in the same file
export const CheckoutBlock = reactExtension("purchase.checkout.block.render", () => (
  <Extension />
));

export const InformationBlock = reactExtension("purchase.checkout.reductions.render-after", () => (
  <ReductionsRenderAfterBlock />
));

function Extension() {

  return (
      <BlockStack border={"base"} spacing="base" padding="base" cornerRadius="base">
        <Text size="medium" emphasis="bold">Deine Vorteile bei ESN:</Text>
        <BlockStack spacing="tight">
        <InlineStack spacing="tight" blockAlignment="start">
            <BlockStack spacing="extraTight">
              <Text emphasis="bold"> ❤️ Zufriedenheitsgarantie</Text>
              <Text size="small">Über 50.000 5-Sterne-Bewertungen bestätigen unsere Top-Produktqualität.</Text>
            </BlockStack>
          </InlineStack>
          
          <InlineStack spacing="tight" blockAlignment="start">
            <BlockStack spacing="extraTight">
              <Text emphasis="bold">📦 Schneller Versand</Text>
              <Text size="small">Deine Bestellung ist in der Regel innerhalb von 2-4 Werktagen bei dir.</Text>
            </BlockStack>
          </InlineStack>
          
          <InlineStack spacing="tight" blockAlignment="start">
            <BlockStack spacing="extraTight">
              <Text emphasis="bold">🗣️ Exzellenter Kundenservice</Text>
              <Text size="small">Unser Support-Team steht dir jederzeit für Fragen und Anliegen zur Verfügung.</Text>
            </BlockStack>
          </InlineStack>
        </BlockStack>
      </BlockStack>
  );
}


function ReductionsRenderAfterBlock() {
  return (
    <BlockStack border={"base"} spacing="base" padding="base" cornerRadius="base">
      <Text size="extraSmall" emphasis="bold" visibility="hidden">Test</Text>
    </BlockStack>
  );
}