import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [value, setValue] = useState(0);

  const handlePlusClick = () => {
    setValue(value + 1);
  };

  const handleMinusClick = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.valueText}>{value}</Text>

        <View style={styles.buttonContainer}>
          <Pressable style={styles.btnStyle} onPress={handlePlusClick}>
            <Text style={styles.btnText}>+1</Text>
          </Pressable>

          <Pressable style={styles.btnStyle} onPress={handleMinusClick}>
            <Text style={styles.btnText}>-1</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'ivory',
  },
  valueText: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  btnStyle: {
    backgroundColor: 'lightgray',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'gray',
  },
  btnText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
  },
});