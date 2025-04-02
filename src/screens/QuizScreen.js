import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image
} from 'react-native';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header'
import cricketQuiz from '../helpers/cricketQuiz'
import { SafeAreaView } from 'react-native-safe-area-context';

const QuizScreen = ({ navigation }) => {
  const {
    saveQuizResult,
    resetCurrentQuizState,
    updateCurrentQuizState,
  } = useContext(QuizTrackerContext);

  const variantImg = [
    require('../../assets/quiz/variantA.png'), 
    require('../../assets/quiz/variantB.png'), 
    require('../../assets/quiz/variantC.png'),
    require('../../assets/quiz/variantD.png')
  ]

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [localQuizState, setLocalQuizState] = useState({ correctAnswers: 0, totalQuestions: cricketQuiz.length });

  const totalQuestions = cricketQuiz.length;
  const currentQuestion = cricketQuiz[currentQuestionIndex];
  const progress = Math.round((currentQuestionIndex / totalQuestions) * 100);

  useEffect(() => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: cricketQuiz.length });
  }, [cricketQuiz]);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setLocalQuizState((prevState) => ({
        ...prevState,
        correctAnswers: prevState.correctAnswers + 1,
      }));
    }
  };

  const handleNextPress = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      saveQuizResult('1', localQuizState.correctAnswers, totalQuestions);
      setIsQuizFinished(true);
    }
  };

  const handleRestartPress = () => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: cricketQuiz.length });
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsQuizFinished(false);
  };

  const handleReturnToHomePress = () => {
    resetCurrentQuizState();
    navigation.navigate('Home');
  };

  if (isQuizFinished) {
    return (
      <SafeAreaView style={styles.containerFinish}>
        <Text style={styles.header}>Quiz Completed</Text>
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            You scored {localQuizState.correctAnswers} out of {totalQuestions} (
            {totalQuestions > 0
              ? Math.round((localQuizState.correctAnswers / totalQuestions) * 100)
              : 0}
            %)
          </Text>
        </View>
        <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.restartButton} onPress={handleRestartPress}>
          <Text style={styles.restartButtonText}>Restart Quiz</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeButton} onPress={handleReturnToHomePress}>
          <Text style={styles.homeButtonText}>Return to Home</Text>
        </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
    <Header show={true} title={'quiz'} restart={handleRestartPress} />
     <SafeAreaView style={styles.container}>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <View style={styles.quizContainer}>
        <View style={styles.wrapperQuestion}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
          <Image source={require('../../assets/quiz/question.png')} />
        </View>
        <View style={{flex: 1, width: '100%'}}>
        <FlatList
          data={currentQuestion.options}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.wrapperButton}>
              
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]}
                onPress={() => handleOptionPress(item)}
                disabled={!!selectedOption}
              >
                <Image source={variantImg[index]} style={styles.variantImage} />
                <Text style={styles.optionText}>{item}</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={styles.quizList}
        />
        </View>
        {selectedOption && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D1D1E',
    padding: 20,
  },
  containerFinish: {
    flex: 1,
    backgroundColor: '#1D1D1E',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBarContainer: {
    height: 14,
    width: '100%',
    backgroundColor: '#d3d3d9',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 20,
    marginBottom: 30,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#EB6925',
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapperQuestion: {
    flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#191919',
    borderRadius: 10,
    padding: 20,
    gap: 10,
    marginBottom: 40,
  },
  questionText: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'left',
    fontWeight: '600',
  },
  quizList: {
    width: '100%',
    paddingHorizontal: 0,
  },
  wrapperButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center', 
    marginBottom: 20,
  },
  variantImage: {
    position: 'absolute',
    left: 10,
    resizeMode: 'contain',
  },
  optionButton: {
    backgroundColor: '#EB69251A',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 85,
    borderWidth: 1,
    borderColor: '#EB6925',    
    marginBottom: 20,
    width: '100%', 
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '500',
    textAlign: 'center',
  },
  correctOption: {
    backgroundColor: '#4CAF50',
  },
  incorrectOption: {
    backgroundColor: '#F44336',
  },
  nextButton: {
    backgroundColor: '#EB6925',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
    width: '90%',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resultContainer: {
    backgroundColor: '#EB6925',
    padding: 30,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  resultText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  wrapperButton: {
    justifyContent: 'center',
    alignItems: 'center',
    // gap: 5,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 15,
    width: 220,
  },
  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: '#BF9469', 
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 15,
    width: 220,
  },
  homeButtonText: {
    color: '#002b5c',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default QuizScreen;
