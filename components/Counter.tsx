import DigitalCounter from "@/assets/icons/digital-counter.svg";
import AppText from "@/components/ui/AppText";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, Vibration, View } from 'react-native';

export default function Counter () {
  const [counter, setCounter] = useState<number>(0);
    return (
        <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.wrapper}>
          <AppText style={styles.counterStyle}>{counter}</AppText>
          <DigitalCounter width="100%" height="100%" />
          <Pressable 
            style={styles.circleButton}
            onPress={()=> {
              setCounter(counter + 1);
              Vibration.vibrate(50);
            }}
          />
          <Pressable 
            style={styles.button}
            onPress={()=> setCounter(0)}
          >
            <Text style={styles.buttonText}>إعادة</Text>
          </Pressable>
        </View>
    </ScrollView>
    );
}



const styles = StyleSheet.create({
  container: {
      flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
   wrapper: {
    width: '85%',
    aspectRatio: 3 / 4,
    alignSelf: 'center',
    position: 'relative',
  },
  circleButton: {
    position: 'absolute',
    width: 132,
    height: 132,
    borderRadius: '50%',
    bottom: '10.5%',
    alignSelf: 'center',
  },
  counterStyle: {
    position: 'absolute',
    fontFamily: 'Digital-Counter-Regular',
    fontSize: 72,
    width: '70%',
    alignSelf: 'center',
    top: '23%',
    zIndex: 1,
    textAlign: 'center',
  },
  button: {
    width: 75,
    alignSelf: 'center',
    backgroundColor: '#3F4E5F',
    color:"white",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: 'Zain-Regular',
  }
});