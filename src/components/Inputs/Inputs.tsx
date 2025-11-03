import {
  TextInput,
  View,
  TextInputProps,
  Pressable,
  StyleSheet,
} from "react-native";
import Text from "../Text";
import React, { PropsWithChildren, useState } from "react";
import Btn from "../Btn";
import { Ionicons } from "@expo/vector-icons";
import { UseFieldArrayRemove } from "react-hook-form";
import { IconLoad } from "../StylesVar";
// import { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
// import { launchImageLibraryAsync } from "expo-image-picker";
// import { Image } from "expo-image";
// import { TimerPickerModal } from "react-native-timer-picker";
// import { convSeconds } from "../../helpers/date";
// import { IconLoad } from "../stylesVar";
// import { ViewFade } from "../Scroll";

const parseDate = (date?: Date) => {
  if (!date) date = new Date();
  const y = date.getFullYear().toString();
  let m = (date.getMonth() + 1).toString();
  let d = date.getDate().toString();
  if (d.length < 2) d = `0${d}`;
  if (m.length < 2) m = `0${m}`;
  return `${y}-${m}-${d}`;
};
const datePlusOne = (sDate: string) => {
  let aux = sDate.split("-");
  aux[2] = (parseInt(aux[2]) + 1).toString();
  return `${aux[0]}-${aux[1]}-${aux[2]}`;
};

type InputT = TextInputProps & {
  password?: boolean;
  label?: string;
  ph?: string;
  value?: string;
  onChange: (t: any) => void;
  isDisabled?: boolean;
};
// export const InputDate = ({ label, onChange, value }: InputT) => {
//   const onChangeDate = (_: any, selectedDate?: Date) => {
//     onChange(parseDate(selectedDate));
//   };

//   const showMode = () => {
//     DateTimePickerAndroid.open({
//       value: new Date(datePlusOne(value ?? "2025-01-01")),
//       onChange: onChangeDate,
//       mode: "date",
//       is24Hour: true,
//     });
//   };

//   return (
//     <View style={st.input_ctn}>
//       <Label>{label}</Label>
//       <Btn style={[st.input, { paddingVertical: 10 }]} onPress={showMode}>
//         <Text>{value}</Text>
//       </Btn>
//     </View>
//   );
// };

// export const InputTime = ({ label, onChange, value }: InputT) => {
//   const [visible, setIsVisible] = useState(false);
//   const showModal = () => setIsVisible(true);

//   const onConfirm = (t: {
//     hours: number;
//     minutes: number;
//     seconds: number;
//   }) => {
//     const hh = t.hours * 3600;
//     const mm = t.minutes * 60;
//     const ss = t.seconds;
//     onChange(hh + mm + ss);
//     setIsVisible(false);
//   };

//   return (
//     <View style={st.input_ctn}>
//       <TimerPickerModal
//         confirmButtonText="Confirmar"
//         cancelButtonText="Cancelar"
//         styles={{
//           container: { width: "90%" },
//           contentContainer: { borderRadius: 6 },
//           confirmButton: {
//             borderColor: "#1B73B300",
//             color: "#1B73B3",
//             fontFamily: "RobotoMedium",
//           },
//           cancelButton: {
//             borderColor: "#1B73B300",
//             color: "#18181866",
//             fontFamily: "RobotoMedium",
//           },
//         }}
//         {...{ visible, setIsVisible, onConfirm }}
//       />
//       <Label>{label}</Label>
//       <Btn style={[st.input, { paddingVertical: 10 }]} onPress={showModal}>
//         <Text>{convSeconds(parseInt(value ?? "0"))}</Text>
//       </Btn>
//     </View>
//   );
// };

export const InputBase = ({
  password,
  label,
  ph = "",
  value,
  onChange,
  onBlur,
  multiline,
  isDisabled,
}: InputT) => {
  let p: [any, any] | null = null;
  if (password) p = useState(false);
  return (
    <View className={className.input_ctn}>
      {label && label?.length > 1 ? <Label>{label}</Label> : null}
      <View className={className.input_box}>
        <TextInput
          {...{ multiline, onBlur }}
          submitBehavior="blurAndSubmit"
          secureTextEntry={p && p[0]}
          placeholder={ph}
          placeholderTextColor="#999999"
          className="flex-1"
          style={{
            opacity: isDisabled ? 0.8 : 1,
            backgroundColor: isDisabled ? "#d4d4d4BF" : "#fff",
            paddingVertical: multiline ? 6 : 0,
          }}
          value={typeof value === "number" ? JSON.stringify(value) : value}
          onChangeText={!isDisabled ? onChange : undefined}
        />
        {p && (
          <Btn
            className="px-2 h-[42px] flex -mr-2 justify-center"
            onPress={() => p[1](!p[0])}
          >
            <Ionicons
              name={!p[0] ? "eye-outline" : "eye-off-outline"}
              size={24}
            />
          </Btn>
        )}
      </View>
    </View>
  );
};

export const CheckBox = ({
  label,
  value,
  onChange,
  isDisabled,
  loading,
  dots,
}: {
  dots?: boolean;
  isDisabled?: boolean;
  label?: string;
  value: boolean;
  onChange: (b: boolean) => void;
  loading?: boolean;
}) => {
  const press = () => {
    if (isDisabled || loading) return null;
    else onChange(!value);
  };
  return (
    <Btn className={className.checkbox} onPress={press}>
      {label && label?.length > 1 ? <Label>{label}</Label> : null}
      {dots && <View style={st.check_ctn} />}
      <View>
        {loading ? (
          <IconLoad size={24} />
        ) : (
          <>
            {!value ? (
              <Ionicons
                name="square-outline"
                size={24}
                color={isDisabled ? "gray" : "#fb923c"}
              />
            ) : (
              <Ionicons
                name="checkbox"
                size={24}
                color={isDisabled ? "gray" : "#fb923c"}
              />
            )}
          </>
        )}
      </View>
    </Btn>
  );
};

export const Line = () => (
  <View
    style={{
      height: 1,
      width: "100%",
      backgroundColor: "#181818A6",
      marginVertical: 12,
    }}
  ></View>
);

const Label = ({ children }: PropsWithChildren) => {
  return <Text variant="medium">{children}</Text>;
};

export const Subtitle = ({ text }: { text: string }) => {
  return <Text style={{ fontFamily: "Anton", fontSize: 16 }}>{text}</Text>;
};

// export const InputImage2 = ({
//   label,
//   value,
//   onChange,
// }: InputT & { remove?: UseFieldArrayRemove; index?: number }) => {
//   const [isOpening, setIsOpening] = useState(false);
//   const pickImage = async () => {
//     setIsOpening(true);
//     let result = await launchImageLibraryAsync({
//       mediaTypes: ["images"],
//       allowsEditing: true,
//       aspect: undefined,
//       quality: 1,
//       base64: true,
//     });
//     if (!result.canceled && result.assets[0].base64) {
//       setIsOpening(false);
//       onChange("data:image/jpeg;base64," + result.assets[0].base64);
//     } else setIsOpening(false);
//   };

//   return (
//     <View style={{ gap: 12 }}>
//       {label && <Label>{label}</Label>}
//       {value ? (
//         <View style={[st.test, st.test2]}>
//           <Btn onPress={pickImage} disabled={isOpening}>
//             <Image
//               source={{ uri: value }}
//               style={{
//                 width: 100,
//                 height: 100,
//                 borderRadius: 6,
//                 borderWidth: 1,
//               }}
//             />
//           </Btn>
//           <Btn
//             style={{ position: "absolute", right: 0, bottom: 0, padding: 12 }}
//             onPress={() => onChange(undefined)}
//           >
//             <Ionicons name="trash-outline" size={24} color="black" />
//           </Btn>
//         </View>
//       ) : (
//         <Btn style={st.test} onPress={pickImage} disabled={isOpening}>
//           {isOpening ? (
//             <IconLoad />
//           ) : (
//             <>
//               <Ionicons name="image-outline" size={32} color="gray" />
//               <Text style={{ color: "gray", fontFamily: "RobotoMedium" }}>
//                 Subir Imagen
//               </Text>
//             </>
//           )}
//         </Btn>
//       )}
//     </View>
//   );
// };
// export const InputSelect = ({
//   label,
//   ph = "",
//   value,
//   onChange,
//   options,
// }: InputT & { options: string[] }) => {
//   const [open, setOpen] = useState(false);

//   const onPress = (option: string) => {
//     onChange(option);
//     setOpen(false);
//   };

//   return (
//     <View style={[st.input_ctn, { position: "relative" }]}>
//       {label && <Label>{label}</Label>}
//       <Pressable
//         style={[st.input_ctn, { zIndex: 300 }]}
//         onPress={() => setOpen(!open)}
//       >
//         <View
//           style={[sel.select, { borderColor: open ? "#181818" : "#18181880" }]}
//         >
//           {value ? (
//             <Text style={{ fontFamily: "Roboto" }}>{value}</Text>
//           ) : (
//             <Text style={{ fontFamily: "Roboto", color: "#18181899" }}>
//               {ph}
//             </Text>
//           )}

//           <Ionicons name="caret-down" size={24} />
//         </View>
//       </Pressable>
//       {open ? (
//         <ViewFade style={sel.select_ctn}>
//           {options.map((o, i) => (
//             <Pressable
//               style={({ pressed }) => ({
//                 width: "100%",
//                 padding: 12,
//                 borderBottomWidth: 1,
//                 justifyContent: "center",
//                 backgroundColor: pressed ? "#1818181A" : "#fff",
//               })}
//               key={i}
//               onPress={() => {
//                 onPress(o);
//               }}
//             >
//               <Text>{o}</Text>
//             </Pressable>
//           ))}
//         </ViewFade>
//       ) : null}
//     </View>
//   );
// };

const className = {
  input_ctn: "w-full gap-1",
  input_box:
    "border border-slate-600/30 rounded-lg px-4 min-h-[42px] relative justify-center items-center flex flex-row",
  checkbox: "flex flex-row gap-3 items-center content-between",
};

const st = StyleSheet.create({
  input_ctn: {},
  input: {
    // backgroundColor:'red',
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#18181880",
    borderRadius: 2,
    paddingHorizontal: 12,
    minHeight: 42,
  },
  check_ctn: {
    borderBottomWidth: 1,
    height: 12,
    flex: 1,
    borderStyle: "dashed",
  },
  plus_box: {
    width: 130,
    height: 130,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  img_label: {
    // marginVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  test: {
    gap: 6,
    width: "100%",
    height: 130,
    backgroundColor: "white",
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "gray",
    justifyContent: "center",
    alignItems: "center",
  },
  test2: {
    width: "100%",
    alignItems: "flex-start",
    paddingLeft: 16,
  },
});

const sel = StyleSheet.create({
  select_ctn: {
    position: "relative",
    top: -7,
    backgroundColor: "white",
    zIndex: 400,
    borderWidth: 1,
    borderBottomWidth: 0,
    // paddingTop: 18,
    // marginTop: -12,
    width: "100%",
  },
  select: {
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#18181880",
    minHeight: 42,
    borderRadius: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  // select_item: ({ pressed }) => ({
  //   width: "100%",
  //   padding: 12,
  //   borderBottomWidth: 1,
  //   justifyContent: "center",
  //   // opacity:pressed?0.7:1,
  //   backgroundColor: pressed ? "#1818181A" : "#fff",
  // }),
});
