import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput } from 'react-native'
import { View } from 'react-native-reanimated/lib/typescript/Animated'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Cal() {

    const router = useRouter()
    const [side,setSide] = useState(0)
    const [area,setarea] = useState(0)
    const [side1,setSide1] = useState(0)
    const [side2,setSide2] = useState(0)
    const [side3,setSide3] = useState(0)

    function CalSquare() {
        var result = side + side1 + side2 + side3 
        setarea(result)
    }

  return (
    <SafeAreaView style={{gap:10,backgroundColor:"white" ,width:"100%",height:"100%", justifyContent:'center' }}>
      
      <Text style={{textAlign:'center',fontSize:20,fontWeight:500,color:'skyblue'}}>คำนวณเส้นรอบรูปสี่เหลี่ยมคางหมู</Text>
 
      <Text style={{color:'red',borderRadius:30,fontSize:15,fontWeight:500,marginLeft:10}}>กรอกด้านหน้า</Text>
    <TextInput
        style={{borderWidth:1,borderColor:'red',borderRadius:30,fontSize:15,fontWeight:500,marginLeft:10}} 
        placeholder='กรอกขนาดเฟรชชี่🥰'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))  }
     />
      <Text style={{color:'orange',borderRadius:30,fontSize:15,fontWeight:500,marginLeft:10}}>กรอกด้านหลัง</Text>
     <TextInput
        style={{borderWidth:1,borderColor:'orange',borderRadius:30,marginLeft:10}} 
        placeholder='กรอกขนาดเฟรชชี่🥰'
        value={side1.toString()}
        onChangeText={(e) => setSide1(Number(e))  }
     />
      <Text style={{color:'gold',borderRadius:30,fontSize:15,fontWeight:500,marginLeft:10}}>กรอกด้านข้าง1</Text>
     <TextInput
        style={{borderWidth:1,borderColor:'gold',borderRadius:30,marginLeft:10}} 
        placeholder='กรอกขนาดเฟรชชี่🥰'
        value={side2.toString()}
        onChangeText={(e) => setSide2(Number(e))  }
     />
      <Text style={{color:'green',borderRadius:30,fontSize:15,fontWeight:500,marginLeft:10}}>กรอกด้านข้าง2</Text>
     <TextInput
        style={{borderWidth:1,borderColor:'green',borderRadius:30,marginLeft:10}} 
        placeholder='กรอกขนาดเฟรชชี่🥰'
        value={side3.toString()}
        onChangeText={(e) => setSide3(Number(e))  }
     />
     <Text style={{fontSize:20,fontWeight:700,marginLeft:10}}> ผลลัพธ์ :{area}</Text>
      <View>
     <Button color={'#9ACD32'} title='ควนนำ' onPress={() =>CalSquare() } />

     </View>
         <Button color={'red'} title='กลับเฟรชชี่😎' onPress={() => router.navigate("/") } />
        
         
    </SafeAreaView>
  )
}