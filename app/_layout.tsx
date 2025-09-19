import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import HeaderComponent from "@/components/header";
import "../global.css";
import { FontAwesome } from '@expo/vector-icons'; // ou 'react-native-vector-icons/FontAwesome'

export default function App() {
  return (
    <>
    <View className='w-full'>
     
      <HeaderComponent />

      <View className='flex items-center justify-between py-24 text-black'>
        <View>
          Usuários cadastrados
        </View>
        <View>


        </View>
      </View>

      
      <View className="absolute bottom-0 left-0 right-0 bg-footer py-7">
        <View className="flex-row items-center justify-center gap-32">
         
          <TouchableOpacity>
            <FontAwesome name="instagram" size={20} color="#8257E5" />
          </TouchableOpacity>

        
          <TouchableOpacity>
              <FontAwesome name="instagram" size={20} color="#8257E5" />

          </TouchableOpacity>
        </View>
      </View>
      </View>
    </>
  );
}
