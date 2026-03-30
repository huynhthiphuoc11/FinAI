import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CoinHandIllustration, PhoneHandIllustration } from '@/components/OnboardingIllustration';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Welcome To\nExpense Manager',
    Illustration: CoinHandIllustration,
  },
  {
    id: '2',
    title: 'Are You Ready To\nTake Control Of\nYour Finances?',
    Illustration: PhoneHandIllustration,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      router.replace('/auth-login');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* Top blue section */}
            <View style={styles.topSection}>
              <Text style={styles.title}>{item.title}</Text>
            </View>

            {/* Bottom white section with illustration */}
            <View style={styles.bottomSection}>
              <View style={styles.illustrationWrapper}>
                <item.Illustration size={220} />
              </View>
            </View>
          </View>
        )}
      />

      {/* Next button & dots */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleNext} activeOpacity={0.7}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>

        <View style={styles.dotContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  slide: {
    width,
    flex: 1,
  },
  topSection: {
    backgroundColor: '#A8D4F5',
    paddingTop: 70,
    paddingBottom: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1B3A4B',
    textAlign: 'center',
    lineHeight: 36,
    fontStyle: 'italic',
  },
  bottomSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  illustrationWrapper: {
    marginTop: -20,
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  nextText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B3A4B',
  },
  dotContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotActive: {
    backgroundColor: '#5BA3E6',
  },
  dotInactive: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#5BA3E6',
  },
});
