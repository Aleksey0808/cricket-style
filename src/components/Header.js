import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFont } from '../context/FontContext';

const Header = ({ show, title, restart }) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container,{backgroundColor: show ? '#EB6925' : '#4CAF50'}]}>
      {show ?
      <View
        style={[
          styles.wrapperRules,
          title === 'quiz' ? { justifyContent: 'space-between', width: '100%' } : {},
        ]}
      >
        <TouchableOpacity
        onPress={() => navigation.goBack()}
        >
         <Image
          source={require('../../assets/header/arrowLeft.png')}
          />
          </TouchableOpacity>
          {title === 'quiz' ?
            <TouchableOpacity
              onPress={() => restart()}
              >
             <Text style={styles.title}>Restart</Text>
            </TouchableOpacity>
          :
          <Text style={styles.title}>{title}</Text>
          }
          
      </View>
      :
      <View style={styles.wrapper}>
        <Text style={styles.title}>Home</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Settings')}
        >
          <Image
          source={require('../../assets/header/settings.png')}
          />

        </TouchableOpacity>
     </View>
      }
     
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 80,
    paddingBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: '#4CAF50', 
  },
  wrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wrapperRules: {
    gap: 20,
    // width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
  },
  title: {
    fontSize: 17,
    color: '#fff',
  },
});

export default Header;
