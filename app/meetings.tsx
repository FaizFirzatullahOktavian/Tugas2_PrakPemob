import { SafeAreaView } from "react-native";
import MeetingList from "../screens/MeetingList";
import { colors } from "../styles";

export default function Meetings(){
    return(
        <SafeAreaView style={{flex:1, backgroundColor: colors.background}}>
            <MeetingList/>
        </SafeAreaView>
    )
}