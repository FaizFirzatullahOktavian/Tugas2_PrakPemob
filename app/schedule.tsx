import { SafeAreaView } from "react-native";
import ScheduleSection from "../screens/ScheduleSection";
import { colors } from "../styles";

export default function Schedule(){
    return(
        <SafeAreaView style={{flex:1, backgroundColor: colors.background}}>
            <ScheduleSection/>
        </SafeAreaView>
    )
}