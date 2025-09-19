import { View, StatusBar, Text, FlatList, StyleSheet, Animated, Image, SafeAreaView } from "react-native";
import { useEffect, useRef } from 'react'

const H_MAX_HEIGHT = 150;
const H_MIN_HEIGHT = 50;
const H_SCROLL_DISTANCE = H_MAX_HEIGHT - H_MIN_HEIGHT;

const HeaderComponent = () => {

  const scrollOffsetY = useRef(new Animated.Value(0)).current;
  
  const headerScrollHeight = scrollOffsetY.interpolate({
    inputRange: [0, H_SCROLL_DISTANCE],
    outputRange: [H_MAX_HEIGHT, H_MIN_HEIGHT],
    extrapolate: 'clamp'
  })
  
  const imageScaleHeight = scrollOffsetY.interpolate({
    inputRange: [0, 150],
    outputRange: [80, 34],
    extrapolate: 'clamp'
  })

  return (
    <SafeAreaView style={{ flex: 1  }}>
      <StatusBar backgroundColor={"#121212"} barStyle="light-content" translucent={false} />
      
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 99,
          width: '100%',
          height: headerScrollHeight,
          padding: 10,
          backgroundColor: "#121212",
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
        >
          
          <Animated.Image
            source={require("../app/logo.png")}
            style={{
              width: 80,
              height: imageScaleHeight,
            }}
            resizeMode="contain"
          />

      </Animated.View>

     
    </SafeAreaView>
  )
}

export default HeaderComponent;

const styles = StyleSheet.create({
  contentHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: "#FFF"
  },
});