import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const DetailedScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { category, screen } = route.params;
  console.log(category.category); 

  return (
    <ScrollView style={{ flex: 1,  }}>
      <Header show={true} title={category.category} />
      {category.category === 'Short History' ? 
        <SafeAreaView style={[styles.container, {gap: category.category === 'Short History' ? 20 : null}]}>

        {category.rules.map((rule, index) => (
          <View key={index} style={{flex: 1, backgroundColor: '#191919', borderRadius: 16, padding: 10, }}>
          <View key={index} style={styles.historyContainer}>
          <View style={styles.teamWrapper}>
            <Image source={rule.team1Flag} style={styles.flagImage} />
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{rule.team1}</Text>
          </View>
          <View style={styles.historyWrapper}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{rule.date}</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{rule.title}</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{rule.venue}</Text>
          </View>
          <View style={styles.teamWrapper}>
            <Image source={rule.team2Flag} style={styles.flagImage} />
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{rule.team2}</Text>
          </View>
          
        </View>
          <Text style={[styles.winner, { fontFamily: fonts.regular }]}>{rule.winner}</Text>
       </View>
        ))}
      </SafeAreaView>
      :
      <SafeAreaView style={styles.container}>

        <Image source={category.img} style={styles.categoryImage} />

        <Text style={[styles.title, { fontFamily: fonts.regular }]}>
          {category.title}
        </Text>

        {category.rules.map((rule, index) => (
          <View key={index} style={styles.ruleContainer}>


            {rule.title && (
              <Text style={[styles.ruleTitle, { fontFamily: fonts.regular }]}>
                {rule.title}
              </Text>
            )}

            {rule.texts && rule.texts.map((text, textIndex) => (
              <Text
                key={textIndex}
                style={[styles.ruleText, { fontFamily: fonts.regular }]}
              >
                {text}
              </Text>
            ))}
          </View>
        ))}
          <TouchableOpacity 
            onPress={() => navigation.navigate('Quiz')}
            style={styles.buttonTest}>
            <Text style={[styles.textTest, { fontFamily: fonts.regular }]}>Test Your Knowledge</Text>
          </TouchableOpacity>
      </SafeAreaView>

      }
      
    </ScrollView>
  );
};

const styles = StyleSheet.create({  
  container: {
    flexGrow: 1,
    backgroundColor: '#2D2E31',
    alignItems: 'center',
    padding: 20,
  },
  categoryImage: {
    marginTop: -40,
    width: width - 40, 
    height: 200, 
    resizeMode: 'cover',
    borderRadius: 20,
  },
  title: {
    fontSize: 22,
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'left',
    width: '100%',
  },
  ruleContainer: {
    width: '100%',
    marginVertical: 15,
  },
  ruleImage: {
    width: width - 40,
    height: 150, 
    resizeMode: 'cover',
    borderRadius: 10,
    marginBottom: 10,
  },
  ruleTitle: {
    fontSize: 18,
    color: '#EB6925',
    marginBottom: 8,
    textAlign: 'left',
  },
  ruleText: {
    fontSize: 16,
    color: '#AEA8B2',
    lineHeight: 25,
    textAlign: 'left',
    marginBottom: 5,
  },

  historyContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'space-between', 
    backgroundColor: '#191919',
    borderRadius: 16,
    paddingVertical: 15, 
    paddingHorizontal: 15,
    gap: 8,
  },
  historyWrapper: {
    flex: 1, 
    flexDirection: 'column',
    alignItems: 'center', 
    justifyContent: 'center',
    gap: 10,
  },
  teamWrapper: {
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: 60, 
    gap: 10,
  },
  text: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
  flagImage: {
    resizeMode: 'contain', 
  },
  winner: {
    color: '#fff',
    fontSize: 10,
    textAlign: 'left',
  },
  buttonTest: {
		justifyContent: 'center',
		textAlign: 'center',
		paddingVertical: 20,
		// paddingHorizontal: 40,
		borderRadius: 85,
		// marginTop: 10,
		width: '100%',
		backgroundColor: '#EB6925'
	},
	textTest: {
		fontSize: 17,
		color: '#fff',
		textAlign: 'center',
	},
});

export default DetailedScreen;