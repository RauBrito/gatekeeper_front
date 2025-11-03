import { Text, View } from "react-native";
import React from "react";
import {
  CheckBox,
  InputBase,
  // InputDate,
  // InputImage2,
  // InputSelect,
  // InputTime,
} from "./Inputs";
import {
  Controller,
  FieldErrors,
  UseControllerProps,
  UseFieldArrayRemove,
} from "react-hook-form";

type KeyS = { [key: string]: any };

function accessDeepProp(obj: any, path: string) {
  if (!path) return obj;
  const properties = path.split(".");
  const leftover = properties.shift();
  if (leftover === undefined || obj[leftover] === undefined) return obj[path];
  return accessDeepProp(obj[leftover], properties.join("."));
}

const Input = <K extends KeyS>({
  options = [],
  errors,
  mode = "text",
  ...props
}: UseControllerProps<K> & {
  password?: boolean;
  multiline?: boolean;
  ph?: string;
  options?: string[];
  errors: FieldErrors<K>;
  mode?: "text" | "date" | "checkbox" | "image" | "select" | "time";
  label?: string;
  remove?: UseFieldArrayRemove;
  index?: number;
  isDisabled?: boolean;
  className?: string;
}) => {
  const msg = accessDeepProp(errors, props.name)?.message;
  return (
    <View className={'w-full '+ props.className} >
      <Controller
        {...props}
        render={({ field: { onChange, onBlur, value } }) => {
          // if (mode === "date")
          //   return <InputDate {...{ ...props, onChange, value }} />;
          // if (mode === "time")
          //   return <InputTime {...{ ...props, onChange, value }} />;
          if (mode === "checkbox")
            return <CheckBox {...{ ...props, onChange, value }} />;
          if (mode === "text")
            return <InputBase {...{ ...props, onChange, value }} />;
          // if (mode === "select")
          //   return <InputSelect {...{ ...props, onChange, value, options }} />;
          // if (mode === "image")
          //   return <InputImage2 {...{ ...props, onChange, value, options }} />;
          else return <View />;
        }}
      />
      {msg && typeof msg === "string" && (
        <Text style={{ color: "red" }}>{msg}</Text>
      )}
    </View>
  );
};

export default Input;
