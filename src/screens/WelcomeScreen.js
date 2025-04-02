import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      text: 'Learn the essential rules, from batting & bowling regulations to dismissals, umpire signals, and DRS reviews. Understand the difference between ODI, Test, and T20 formats.',
    },
    {
      text: 'Are you a true cricket fan? Challenge yourself with exciting quizzes on cricket history, legendary matches, and tricky rules.',
    },
    {
      text: 'Whether you`re a beginner or an expert, this section has everything you need to understand and enjoy cricket better!',
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/welcome.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <View style={{paddingHorizontal: 20,}}>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {stepsData[step].text}
          </Text>
          </View>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Image
            source={require('../../assets/elements/arrowRight.png')}
            style={styles.eggImage}
          />
        </TouchableOpacity>
        </View>

      
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  wrapper: {
    height: 350,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EB692599',
    // paddingHorizontal: width * 0.05,
    paddingTop: 60,
    borderTopRightRadius: 55,
    borderTopLeftRadius: 55,
  },
  text: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 600,
    textAlign: 'center',
    marginBottom: 25,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  nextButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: '#232323', 
    paddingVertical: 20,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    // marginBottom: 40,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});

export default WelcomeScreen;