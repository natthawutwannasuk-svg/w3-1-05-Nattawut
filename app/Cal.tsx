import { View, Text,Button,TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter()
    const [side,setSide] = useState(0)
    const [area,setarea] = useState(0)

    function CalSquare() {
        var result = side * side
        setarea(result)
    }

  return (
    <SafeAreaView style={{gap:10,backgroundColor:"skyblue" ,width:"100%",height:"100%", justifyContent:'center' }}>
      <Text style={{textAlign:'center',fontSize:20,fontWeight:500,color:'skyblue'}}>คำนวณเฟรชชี่</Text>
    <Text style={{textAlign:'center',fontSize:20,fontWeight:500,color:'blue'}}>ด้าน : {side}, พื้นที่:{area} </Text>
    <TextInput
        style={{borderWidth:1,borderColor:'purple', borderRadius:30}} 
        placeholder='กรอกขนาดของด้าน🥰'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))  }
     />
     <View style={{padding:10, }}>
     <Button   color={'#9ACD32'} title='ควนนำ' onPress={() =>CalSquare() } />
      </View>
      <View style={{padding:10, }}>
         <Button color={'red'} title='กลับเฟรชชี่😎' onPress={() => router.navigate("/") } />

         </View>
        
         
    </SafeAreaView>
  )
}