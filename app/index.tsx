import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {

  const router = useRouter()

  return (
    <SafeAreaView style={{ gap: 10, width: "100%", height: '100%', justifyContent: 'center', backgroundColor: 'skyblue' }}>

      <View style={{padding: 5, backgroundColor: "white", margin: 15, height: "20%", justifyContent: 'center', borderRadius: 30 }}>
        <View>
          <Text></Text>
        </View>
        <View style={{ marginBottom: 10 }}>
          <Button color={"blue"} title='หน้าคำนวณพื้นที่สื่เหลื่อมจัตุรัส' onPress={() => router.navigate("/Cal")} />
        </View>
        <Button color={'#9ACD32'} title='หน้าเส้นรอบรูปสี่เหลี่ยมคางหมู' onPress={() => router.navigate("/hi")} />
      </View>
    </SafeAreaView>
  )
}