import { PropsWithChildren, useEffect, useState } from "react";
import { Keyboard, RefreshControl, ScrollView, View } from "react-native";

type Props = PropsWithChildren & {
  refreshing?: boolean;
  onRefresh?: () => void;
  nav?: number;
  navAdmin?: number;
};

const Scroll = ({
  refreshing = false,
  onRefresh,
  children,
  nav,
  navAdmin,
}: Props) => {
  const [keyboardStatus, setKeyboardStatus] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardStatus(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardStatus(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="flex gap-3 min-h-[100vh] bg-white"
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          ) : undefined
        }
      >
        {children}
      </ScrollView>
      {/* <MsgModal /> */}
      {/* {nav && !keyboardStatus && <NavBar active={nav} />} */}
      {/* {navAdmin && !keyboardStatus && <NavBarAdmin active={navAdmin} />} */}
    </View>
  );
};

export default Scroll;
