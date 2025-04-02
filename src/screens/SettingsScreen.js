import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ route, navigation }) => {
  const fonts = useFont();

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://webrayzz.xyz/cricketstyle-policy');
  };

  const handleTermsOfUse = () => {
    Linking.openURL('https://webrayzz.xyz/cricketstyle-terms');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#2D2E31', }}>
      <Header show={true} title={'Settings'} />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <View style={styles.wrapperPolicy}>
            <View style={styles.imageContainer}>
              <Image style={styles.img} source={require('../../assets/settings/terms.png')} />
            </View>
            <TouchableOpacity onPress={handleTermsOfUse}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.wrapperPolicy}>
            <View style={styles.imageContainer}>
              <Image style={styles.img} source={require('../../assets/settings/policy.png')} />
            </View>
            <TouchableOpacity onPress={handlePrivacyPolicy}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({  
  container: {
    flexGrow: 1,
    backgroundColor: '#2D2E31',
    alignItems: 'flex-start',
    padding: 20,
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 20,
    width: '100%',
  },
  wrapperPolicy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    width: '100%', 
  },
  imageContainer: {
    width: 40,
    height: 25, 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10, 
  },
  img: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'left',
  },
});

export default SettingsScreen;