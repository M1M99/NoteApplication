import { StyleSheet, Text, TouchableOpacity } from "react-native"
type Props = {
    content: string,
    onPress?: () => void
}

function CustomButton({ content, onPress }: Props) {
    return (
        <TouchableOpacity style={styles.buttonMain} onPress={onPress} >
            <Text style={styles.text}>{content}</Text>
        </TouchableOpacity>
    )
}

export default CustomButton
const styles = StyleSheet.create({
    buttonMain: {
        alignItems: 'center',
        paddingVertical: 10,
        justifyContent: 'center',
        alignSelf: 'center',
        width: '40%',
        backgroundColor: '#000',
        borderRadius: 4,
        marginVertical: 10
    },
    text: {
        color: '#fff',
    }
})