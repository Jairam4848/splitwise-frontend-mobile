import {
  forwardRef,
  useContext,
  useId,
  useState,
  type ComponentRef,
} from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandFontsContext, BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { fontFamilies } from "@/constants/typography";

type Props = TextInputProps & {
  label: string;
  icon: BrandIconName;
  error?: string;
  password?: boolean;
};

export const SignupField = forwardRef<ComponentRef<typeof TextInput>, Props>(
  function SignupField(
    { label, icon, error, password = false, style, onFocus, onBlur, ...props },
    ref,
  ) {
    const [focused, setFocused] = useState(false);
    const [visible, setVisible] = useState(false);
    const fontsLoaded = useContext(BrandFontsContext);
    const id = useId();
    return (
      <View style={styles.field}>
        <BrandText nativeID={id} weight="semibold" style={styles.label}>
          {label}
        </BrandText>
        <View
          style={[
            styles.box,
            focused && styles.focused,
            !!error && styles.invalid,
          ]}
        >
          <BrandIcon
            name={icon}
            color={focused ? colors.orange : colors.muted}
            size={19}
          />
          <TextInput
            ref={ref}
            accessibilityLabel={label}
            accessibilityLabelledBy={id}
            placeholderTextColor={colors.muted}
            selectionColor={colors.orange}
            {...props}
            secureTextEntry={password && !visible}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            style={[
              styles.input,
              { fontFamily: fontsLoaded ? fontFamilies.regular : undefined },
              style,
            ]}
          />
          {password ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visible ? "Hide password" : "Show password"}
              accessibilityState={{ checked: visible }}
              hitSlop={8}
              onPress={() => setVisible((value) => !value)}
              style={styles.toggle}
            >
              <BrandIcon
                name={visible ? "eye-off" : "eye"}
                color={colors.muted}
                size={20}
              />
            </Pressable>
          ) : null}
        </View>
        {error ? (
          <BrandText accessibilityRole="alert" style={styles.error}>
            {error}
          </BrandText>
        ) : null}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  field: { gap: 8 },
  label: { fontSize: 10, letterSpacing: 1.6, color: "#625D54" },
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    minHeight: 55,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 15,
    backgroundColor: colors.card,
  },
  focused: { borderColor: colors.orange, backgroundColor: "#FFFFFF" },
  invalid: { borderColor: colors.error },
  input: {
    flex: 1,
    minWidth: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    outlineStyle: "solid",
    outlineColor: "transparent",
    outlineWidth: 0,
    paddingVertical: 15,
    fontSize: 15,
    color: colors.ink,
  },
  toggle: {
    minHeight: 44,
    minWidth: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  error: { color: colors.error, fontSize: 12, lineHeight: 17 },
});
