import { useEffect } from "react";
import {Circle, Svg} from "react-native-svg"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { Dimensions } from "react-native";

const className = {
  text: {
    "default": "font-[Poppins-Regular]",
    "subtext": "color-slate-600/80 text-sm font-[Poppins-Regular]",
    "medium": "font-[Poppins-Medium]",
    "header": "text-2xl font-[Poppins-Medium]",
    "header-semi": "text-2xl font-[Poppins-Semibold]",
    "header-bold": "text-2xl font-[Poppins-Bold]",
  },
};

export const IconLoad = ({ size = 24, color = "#191919" }) => {
  let deg = useSharedValue(0);
  useEffect(() => {
    deg.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.linear }),
      -1
    );
  }, []);
  const as = useAnimatedStyle(() => ({
    transform: [{ rotate: `${deg.value * 360}deg` }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: "100%",
          display: "flex",
          alignItems: "center",
        },
        as,
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle
          cx="2.4"
          cy="12"
          r="2.4"
          transform="rotate(-90 2.4 12)"
          fill={color}
          fillOpacity="0.8"
        />
        <Circle
          cx="12.0001"
          cy="21.6001"
          r="2.4"
          transform="rotate(-90 12.0001 21.6001)"
          fill={color}
          fillOpacity="0.6"
        />
        <Circle
          cx="21.6"
          cy="12"
          r="2.4"
          transform="rotate(-90 21.6 12)"
          fill={color}
          fillOpacity="0.4"
        />
        <Circle
          cx="12.0001"
          cy="2.4"
          r="2.4"
          transform="rotate(-90 12.0001 2.4)"
          fill="#191919"
        />
        <Circle
          cx="5.21174"
          cy="18.7882"
          r="2.4"
          transform="rotate(-45 5.21174 18.7882)"
          fill={color}
          fillOpacity="0.7"
        />
        <Circle
          cx="18.7882"
          cy="18.7883"
          r="2.4"
          transform="rotate(-45 18.7882 18.7883)"
          fill={color}
          fillOpacity="0.5"
        />
        <Circle
          cx="18.7882"
          cy="5.21178"
          r="2.4"
          transform="rotate(-45 18.7882 5.21178)"
          fill={color}
          fillOpacity="0.3"
        />
        <Circle
          cx="5.21174"
          cy="5.21178"
          r="2.4"
          transform="rotate(-45 5.21174 5.21178)"
          fill={color}
          fillOpacity="0.9"
        />
      </Svg>
    </Animated.View>
  );
};

export default className;


export const ww = Dimensions.get('window').width;
export const wh = Dimensions.get('window').height;
