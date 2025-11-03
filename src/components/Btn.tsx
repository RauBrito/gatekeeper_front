import { PropsWithChildren } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Text from "./Text";

type CustomBtn = PropsWithChildren &
  PressableProps & {
    style?: StyleProp<ViewStyle>;
    disabled?: boolean;
  };

export default function Btn({
  children,
  style,
  disabled,
  ...props
}: CustomBtn) {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        { opacity: pressed || disabled ? 0.5 : 1 },
        style,
      ]}
    >
      {/* {filter ? f.clean(children) : children} */}
      {children}
    </Pressable>
  );
}

export const BtnPrimary = ({children,className,...props}:CustomBtn) => {
  return (
    <Btn className={"bg-orange-400 py-4 w-full max-w-[320px] rounded-full " +className} {...props} >
      <Text variant="medium" className="text-white text-center">{children}</Text>
    </Btn>
  );
};
