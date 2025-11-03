import { View } from "react-native";
import Text from "../../../components/Text";
import Input from "../../../components/Inputs/Input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckBox } from "../../../components/Inputs/Inputs";
import Btn from "../../../components/Btn";
import { OrSignLine } from "../Login/LoginScreen";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import { wh, ww } from "../../../components/StylesVar";
import Scroll from "../../../components/Scroll";
import CodeScreen from "./CodeScreen";
import { StatusBar } from "expo-status-bar";

const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
  remember: z.boolean(),
});

type registerFields = z.infer<typeof registerSchema>;

const Register = ({ confirm }: any) => {
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useForm<registerFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  return (
    <Scroll>
      <View className="py-5 flex-1 flex items-center gap-5 bg-white">
        <View className="flex flex-col w-2/3 gap-4 mt-10 ">
          <Text variant="header" className="text-center ">
            Create an Account
          </Text>
          <Text variant="subtext" className="text-center">
            Fill your information below or register with your social account
          </Text>
        </View>
        <Input
          {...{ errors, control }}
          name="email"
          ph="Email"
          label="Email"
          className="max-w-[320px]"
        />
        <Input
          {...{ errors, control }}
          name="email"
          ph="Email"
          label="Email"
          className="max-w-[320px]"
        />
        <Input
          {...{ errors, control }}
          name="password"
          ph="************"
          label="Contraseña"
          className="max-w-[320px]"
          password
        />
        <View className="flex flex-row items-center gap-2 w-full max-w-[320px]">
          <CheckBox onChange={() => {}} value={true} />
          <Text>Agreed with ToS</Text>
        </View>

        <Btn
          className="bg-orange-400 py-4 w-full max-w-[320px] rounded-full my-4"
          onPress={confirm}
        >
          <Text className="text-white text-center">Sign Up</Text>
        </Btn>

        <OrSignLine />

        <View className="flex flex-row gap-4 my-8">
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
        </View>

        <Text>Already have an account? SignIn</Text>
      </View>
    </Scroll>
  );
};

const RegisterScreen = () => {
  const ml = useSharedValue(1);

  const one = () => (ml.value = withSpring(-ww));
  const zero = () => (ml.value = withSpring(0));
  return (
    <Animated.View
      className="flex-1 flex-row min-w-[200vw]"
      style={{ left: ml }}
    >
      <StatusBar style="dark" />
      <Register confirm={one} />
      <CodeScreen back={zero} />
    </Animated.View>
  );
};
export default RegisterScreen;

const BT = ({ onPress }: any) => {
  return (
    <Btn onPress={onPress} className="bg-white/50 px-6 py-3 rounded-md">
      <Text>Click Me</Text>
    </Btn>
  );
};
