import { View } from "react-native";
import React, { Component } from "react";
import Text from "../../../components/Text";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import Input from "../../../components/Inputs/Input";
import Btn, { BtnPrimary } from "../../../components/Btn";

const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
  remember: z.boolean(),
});

type loginFields = z.infer<typeof registerSchema>;

export const LoginScreen = () => {
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useForm<loginFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "stfu",
      password: "",
      remember: false,
    },
  });

  return (
    <View className="justify-center flex-1 bg-white">
      <View className="p-5 flex items-center gap-5">
        <View className="flex flex-col w-2/3 gap-4 mt-10 ">
          <Text variant="header" className="text-center ">
            Sign In
          </Text>
          <Text variant="subtext" className="text-center mb-6">
            Hi, welcome back, you've been missed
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
          name="password"
          ph="************"
          label="Contraseña"
          className="max-w-[320px]"
          password
        />
        <Btn className="w-full items-end">
          <Text className="underline text-orange-400">Forgot Password?</Text>
        </Btn>
        <BtnPrimary>Sign In</BtnPrimary>

        <View className="my-6">
          <OrSignLine />
        </View>

        <View className="flex flex-row gap-4">
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
          <View className="w-[64px] h-[64px] bg-slate-200 rounded-full" />
        </View>

        <Text className="mt-6">Already have an account? SignIn</Text>
      </View>
    </View>
  );
};

export default LoginScreen;

export const OrSignLine = () => (
  <View className="flex flex-row w-[240px] items-center gap-2">
    <View className="flex-1 h-[1px] bg-slate-600/30 " />
    <Text variant="subtext">Or sign up with</Text>
    <View className="flex-1 h-[1px] bg-slate-600/30 " />
  </View>
);
