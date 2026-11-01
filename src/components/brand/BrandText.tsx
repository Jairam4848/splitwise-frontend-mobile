import { createContext, useContext } from "react";
import { Text, type TextProps } from "react-native";
import { colors } from "@/constants/colors";
import { fontFamilies } from "@/constants/typography";

export const BrandFontsContext = createContext(false);

export function BrandText({
  weight = "regular",
  style,
  ...props
}: TextProps & { weight?: keyof typeof fontFamilies }) {
  const fontsLoaded = useContext(BrandFontsContext);
  return (
    <Text
      {...props}
      style={[
        {
          color: colors.ink,
          fontFamily: fontsLoaded ? fontFamilies[weight] : undefined,
        },
        style,
      ]}
    />
  );
}
