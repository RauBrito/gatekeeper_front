import { StyleProp, Text as RNText, TextProps, TextStyle } from "react-native";
import React, { PropsWithChildren } from "react";
import StylesVar from "./StylesVar";
// import { filter as f } from '../helpers/filter'


type CustomTextType = PropsWithChildren & TextProps & {
  filter?: boolean,
  variant?:"default" |"subtext" |"medium"|"header" |"header-bold"
}

export default function Text({ children,variant="default", filter = false,className, ...props }: CustomTextType) {
  return (
    <RNText
    className={`${StylesVar.text[variant]} ${className}`}
    {...props}
    >
      {/* {filter ? f.clean(children) : children} */}
      {children}
    </RNText>
  );
}
