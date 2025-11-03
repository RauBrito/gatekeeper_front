import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import supabase from "../helpers/supabaseClient";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { testApi } from "../api/api";

export default function () {
  GoogleSignin.configure({  
    webClientId:
      "38368717159-e08l33sbq4u9oh2pmm7qfn0b4b2hg4eq.apps.googleusercontent.com",
  });

  const test = async () => {
    const { status, data } = await testApi();
    console.log(status);
    console.log(data);
  };

  return (
    <View>
      <Text>Aver</Text>
      <TouchableOpacity className="p-8 bg-red-300" onPress={test}>
        <Text>Aver 2</Text>
      </TouchableOpacity>
      <GoogleSigninButton
        size={GoogleSigninButton.Size.Wide}
        color={GoogleSigninButton.Color.Dark}
        onPress={async () => {

          console.log('test1');
          try {
            await GoogleSignin.hasPlayServices()
            console.log('has it???');
            const userInfo = await GoogleSignin.signIn()
            if (userInfo?.data?.idToken) {
              console.log('it works??');
              const { data, error } = await supabase.auth.signInWithIdToken({
                provider: 'google',
                token: userInfo.data.idToken,
              })
              console.log(data)
            } else {
              throw new Error('no ID token present!')
            }
          } catch (error: any) {
            console.log("GOOGLE SIGN IN ERROR CODE",error.code);
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
              // user cancelled the login flow
            } else if (error.code === statusCodes.IN_PROGRESS) {
              // operation (e.g. sign in) is in progress already
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
              // play services not available or outdated
            } else {
              console.log(error);
              // some other error happened
            }
          }
        }}
      />
    </View>
  );
}
