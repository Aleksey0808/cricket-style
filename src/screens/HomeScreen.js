import React, { useContext, useState, useEffect } from 'react';
import { 
	AppState,
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
	Modal,
	TextInput,
	ScrollView
} from 'react-native';
import { useFont } from '../context/FontContext';
import cricketRules from '../helpers/cricketRules'; 
import historyDate from '../helpers/historyDate'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header'
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const fonts = useFont();

		const getPermission = async () => {
			if (AppState.currentState === "active") {
				await requestTrackingPermissionsAsync();
			} else {
				setTimeout(() => getPermission(), 100);
			}
		};

		useEffect(() => {
			getPermission();
		}, []);

    const renderCategory = ({ item }) => (
        <TouchableOpacity 
            style={styles.categoryCard} 
            onPress={() => navigation.navigate('Detailed', { category: item, })}
        >
            <Image source={ item.image } style={styles.categoryImage} />
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.category}
            </Text>
        </TouchableOpacity>
    );

    return (
			<ScrollView style={{flex: 1}}>
				<Header />
        <SafeAreaView style={styles.container}>
						<View style={styles.headerImage}>
							<Image source={require('../../assets/home/header.png')} style={styles.headerImg} />
						</View>

            <Text style={[styles.title, { fontFamily: fonts.regular }]}>
							Cricket Rules
            </Text>
							<View style={styles.listContainer}>
							{cricketRules.map((item) => (
								<View key={item.id}>
									{renderCategory({ item })}
								</View>
							))}
							</View>
					<TouchableOpacity 
						onPress={() => navigation.navigate('Quiz')}
						style={styles.buttonTest}>
						<Text style={[styles.textTest, { fontFamily: fonts.regular }]}>Test Your Knowledge</Text>
					</TouchableOpacity>
					<Text style={[styles.title, { fontFamily: fonts.regular }]}>
						History
            </Text>
						<View style={styles.listContainer}>
							{historyDate.map((item) => (
								<View key={item.id}>
									{renderCategory({ item })}
								</View>
							))}
							</View>
        </SafeAreaView>
				</ScrollView>
    );
};

const styles = StyleSheet.create({  
	container: {
		flex: 1,
		paddingHorizontal: 20,
		backgroundColor: '#1D1D1E',
		alignItems: 'center',
},
	headerImage: {
		marginTop: -40,
		// marginTop: 20,
	},
	headerImg: {
		resizeMode: 'cover',
},
	title: {
		width: '100%',
		marginTop: 10,
		fontSize: 32, 
		color: '#EB6925',
		textAlign: 'left',
	},
	listContainer: {
		width: '100%',
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		marginVertical: 20,
		paddingBottom: 20,
	},
	
	categoryCard: {
		height: 150,
		width: (width - 60) / 2,
		backgroundColor: '#101010',
		marginBottom: 12,
		borderRadius: 10,
		alignItems: 'center',
		justifyContent: 'center',
		elevation: 5,
		shadowColor: '#5a5151',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 4,
		gap: 10,
	},
	
	categoryImage: {
		resizeMode: 'contain',
	},
	categoryText: {
			fontSize: 18,
			color: '#EB6925',
			marginTop: 10,
			textAlign: 'center',
	},
	buttonTest: {
		justifyContent: 'center',
		textAlign: 'center',
		paddingVertical: 20,
		borderRadius: 85,
		marginTop: -20,
		width: '100%',
		backgroundColor: '#EB6925'
	},
	textTest: {
		fontSize: 17,
		color: '#fff',
		textAlign: 'center',
	},
});

export default HomeScreen;
