import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Rect, Path, Ellipse, G, Defs, LinearGradient, Stop } from 'react-native-svg';

export function CoinHandIllustration({ size = 200 }: { size?: number }) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size * 0.7} height={size * 0.7} viewBox="0 0 120 120">
        <Defs>
          <LinearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#F5C5A3" />
            <Stop offset="1" stopColor="#E8A87C" />
          </LinearGradient>
          <LinearGradient id="coinGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFD700" />
            <Stop offset="1" stopColor="#F0A500" />
          </LinearGradient>
          <LinearGradient id="sleeveGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#5BA3E6" />
            <Stop offset="1" stopColor="#3B82C4" />
          </LinearGradient>
        </Defs>

        {/* Hand - palm */}
        <Path
          d="M25,75 Q20,70 22,62 Q24,55 35,52 L75,52 Q85,55 85,62 Q87,70 80,75 Z"
          fill="url(#skinGrad)"
        />
        {/* Fingers */}
        <Ellipse cx="35" cy="50" rx="5" ry="8" fill="url(#skinGrad)" />
        <Ellipse cx="47" cy="47" rx="5" ry="10" fill="url(#skinGrad)" />
        <Ellipse cx="59" cy="47" rx="5" ry="10" fill="url(#skinGrad)" />
        <Ellipse cx="71" cy="49" rx="5" ry="9" fill="url(#skinGrad)" />

        {/* Sleeve */}
        <Path
          d="M15,78 Q12,72 20,68 L30,75 Q22,82 18,90 Q10,95 8,88 Z"
          fill="url(#sleeveGrad)"
        />
        <Rect x="5" y="82" width="25" height="20" rx="5" fill="url(#sleeveGrad)" />

        {/* Coins falling */}
        <G>
          <Circle cx="45" cy="30" r="10" fill="url(#coinGrad)" />
          <Ellipse cx="45" cy="30" rx="7" ry="7" fill="none" stroke="#DAA520" strokeWidth="1" />
          <Rect x="43" y="25" width="4" height="10" rx="1" fill="#DAA520" opacity={0.5} />
        </G>
        <G>
          <Circle cx="65" cy="18" r="8" fill="url(#coinGrad)" opacity={0.9} />
          <Ellipse cx="65" cy="18" rx="5.5" ry="5.5" fill="none" stroke="#DAA520" strokeWidth="1" />
        </G>
        <G>
          <Circle cx="55" cy="8" r="7" fill="url(#coinGrad)" opacity={0.7} />
          <Ellipse cx="55" cy="8" rx="4.5" ry="4.5" fill="none" stroke="#DAA520" strokeWidth="1" />
        </G>
      </Svg>
    </View>
  );
}

export function PhoneHandIllustration({ size = 200 }: { size?: number }) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size * 0.7} height={size * 0.7} viewBox="0 0 120 120">
        <Defs>
          <LinearGradient id="skinGrad2" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#F5C5A3" />
            <Stop offset="1" stopColor="#E8A87C" />
          </LinearGradient>
          <LinearGradient id="sleeveGrad2" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#5BA3E6" />
            <Stop offset="1" stopColor="#3B82C4" />
          </LinearGradient>
        </Defs>

        {/* Phone body */}
        <Rect x="35" y="10" width="35" height="65" rx="6" fill="#E8F0FE" stroke="#B0C4DE" strokeWidth="1.5" />
        {/* Screen */}
        <Rect x="39" y="18" width="27" height="45" rx="2" fill="#FFFFFF" />
        {/* Screen content lines */}
        <Rect x="43" y="25" width="19" height="3" rx="1.5" fill="#B0C4DE" />
        <Rect x="43" y="32" width="14" height="3" rx="1.5" fill="#B0C4DE" />
        <Rect x="43" y="39" width="19" height="3" rx="1.5" fill="#B0C4DE" />
        <Rect x="43" y="46" width="10" height="3" rx="1.5" fill="#B0C4DE" />

        {/* Checkmark circle */}
        <Circle cx="68" cy="45" r="10" fill="#4CAF50" />
        <Path d="M63,45 L66,48 L73,41" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Left hand holding phone */}
        <Path
          d="M30,35 Q25,38 27,50 L28,68 Q30,75 35,75 L35,30 Q32,30 30,35Z"
          fill="url(#skinGrad2)"
        />
        {/* Thumb */}
        <Ellipse cx="33" cy="42" rx="4" ry="7" fill="url(#skinGrad2)" transform="rotate(-15, 33, 42)" />

        {/* Left sleeve */}
        <Path
          d="M20,65 Q18,58 25,50 L30,55 L28,72 Q22,78 18,75 Z"
          fill="url(#sleeveGrad2)"
        />
        <Rect x="12" y="70" width="22" height="18" rx="5" fill="url(#sleeveGrad2)" />

        {/* Right hand pointing */}
        <Path
          d="M80,55 Q90,52 95,55 Q98,58 95,62 Q90,65 80,63 Z"
          fill="url(#skinGrad2)"
        />
        {/* Right index finger */}
        <Ellipse cx="72" cy="58" rx="12" ry="4" fill="url(#skinGrad2)" transform="rotate(-5, 72, 58)" />

        {/* Right sleeve */}
        <Rect x="88" y="50" width="20" height="18" rx="5" fill="url(#sleeveGrad2)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: '#E3EFFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
