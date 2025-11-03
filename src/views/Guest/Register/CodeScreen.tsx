import { Ionicons } from "@expo/vector-icons";
import Btn, { BtnPrimary } from "../../../components/Btn";
import { View } from "react-native";
import Text from "../../../components/Text";
import Scroll from "../../../components/Scroll";

const CodeScreen = ({ back }: { back: any }) => {
  return (
    <View className="pt-16 pb-5 flex-1 flex items-center gap-5 bg-white">
      <Btn
        className="border border-black/25 self-start ml-6 p-2 rounded-full"
        onPress={back}
      >
        <Ionicons name="arrow-back-outline" size={24} />
      </Btn>
      <View className="flex flex-col w-2/3 gap-4 ">
        <Text variant="header" className="text-center ">
          Verify Code
        </Text>
        <View className="flex w-full">
          <Text variant="subtext" className="text-center">
            Please enter the code we just sent to email
          </Text>
          <Text variant="medium" className="text-center !text-orange-400">
            example@gmail.com
          </Text>
        </View>
      </View>
      <Code />

      <Btn className="p-3 items-center">
        <Text variant="subtext">Didn't receive the code?</Text>
        <Text variant="medium" className="underline">
          Resend Code
        </Text>
      </Btn>

      <BtnPrimary>Verify</BtnPrimary>
    </View>
  );
};

const Code = () => {
  const className = "py-3 px-8 border rounded-xl border-slate-600/30";
  return (
    <View className="flex flex-row self-center gap-3  justify-between">
      <Text className={className}>1</Text>
      <Text className={className}>1</Text>
      <Text className={className}>1</Text>
      <Text className={className}>1</Text>
    </View>
  );
};

export default CodeScreen;
