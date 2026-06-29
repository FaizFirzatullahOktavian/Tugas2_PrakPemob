import { SafeAreaView } from "react-native";
import CourseSummary from "../screens/CourseSummary";
import { colors } from "../styles";

export default function Summary(){
    return(
        <SafeAreaView style={{flex:1, backgroundColor: colors.background}}>
            <CourseSummary/>
        </SafeAreaView>
    )
}