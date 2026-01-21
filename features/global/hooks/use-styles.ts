import { StyleSheet, TextStyle, ViewStyle } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { useColorScheme } from "./use-color-scheme.web";



export default function useStyles(){

    const theme = useColorScheme() ?? 'light'
    const isDark = theme === 'dark'
    const scaleFont = (size: number) => RFValue(size)
    const scaleSpace = (size: number) => RFValue(size)

    return {
        colors: {
            bgPrimary: isDark ? '#0f0f10' : '#fdfdfd',
            bgSecondary: isDark ? '#1b1b1d' : '#f1f2f6',
            textPrimary: isDark ?'#FFF' : '#111',
            textSecondary: isDark ?'#DDD' : '#222',
            muted: isDark ? '#9ca3af' : '#4b5563',
            overlay: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.08)',
            
            mainColor: '#6E2CF3',

            constrastPrimary: isDark ? '#FFF' : '#111',
            constrastSecondary: isDark ? '#DDD' : '#222',


            gradiant: ['#6E2CF3','#5966ecff'] as const,
        },

        styles : {
            container: styles.container,
            filled_container: {
                ...styles.container,
                backgroundColor: isDark ? '#111' : '#EEE',
                padding: scaleSpace(8)
            },
            bg: {
                flex: 1,
                backgroundColor: isDark ? '#0f0f10' : '#fdfdfd'
            },
            bgPrimary:       {backgroundColor: isDark ? '#0f0f10' : '#fdfdfd'},
            bgSecondary:     {backgroundColor: isDark ? '#1b1b1d' : '#f1f2f6'},
            textPrimary:     {color:           isDark ? '#FFF' : '#111'},
            textSecondary:   {color:           isDark ? '#CCC' : '#222'},
            textMuted:       {color:           isDark ? '#9ca3af' : '#4b5563', fontSize: scaleFont(14)},
            borderPrimary:   {borderColor:     isDark ? '#111' : '#FFF'},
            borderSecondary: {borderColor:     isDark ? '#222' : '#DDD' },
            borderMain:      {borderColor:     '#6E2CF3' },
            middle: {
                position: 'absolute',
                left: '50%',
                transform: [{translateX: '-50%'}]
            } as ViewStyle,
            label: {
                marginBottom: scaleSpace(3),
                fontWeight: 'bold',
                color: isDark ? '#DDD' : '#333',
                fontSize: scaleFont(14)
            } as TextStyle,
            input: {
                backgroundColor: isDark ? '#151515' : '#F5f5f5',
                borderColor: isDark ? '#222' : '#DDD',
                borderRadius: 5,
                borderWidth: 1,
                color:           isDark ? '#DDD' : '#222',
                paddingVertical: scaleSpace(8),
                paddingHorizontal: scaleSpace(10),
                fontSize: scaleFont(15)
            } as TextStyle,

            title: {
                color: isDark ? '#FFF' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(24),
            } as TextStyle,
            subtitle: {
                color: isDark ? '#CCC' : '#444',
                fontWeight: 400,
                textAlign: 'center',
                fontSize: scaleFont(14)
            } as TextStyle,

            h1: {
                color: isDark ? '#FFF' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(28),
                lineHeight: scaleFont(34)
            } as TextStyle,
            h2: {
                color: isDark ? '#FFF' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(24),
                lineHeight: scaleFont(30)
            } as TextStyle,
            h3: {
                color: isDark ? '#EEE' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(20),
                lineHeight: scaleFont(26)
            } as TextStyle,
            h4: {
                color: isDark ? '#EEE' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(18),
                lineHeight: scaleFont(22)
            } as TextStyle,
            h5: {
               color: isDark ? '#DDD' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(16),
                lineHeight: scaleFont(20)
            } as TextStyle,
            h6: {
                color: isDark ? '#DDD' : '#222',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: scaleFont(14),
                lineHeight: scaleFont(18)
            } as TextStyle,

            paragraph: {
                color: isDark ? '#e5e7eb' : '#111827',
                fontSize: scaleFont(15),
                lineHeight: scaleFont(22)
            } as TextStyle,

            card: {
                backgroundColor: isDark ? '#16181d' : '#f9fafb',
                borderRadius: 12,
                padding: scaleSpace(14),
                borderWidth: 1,
                borderColor: isDark ? '#1f2937' : '#e5e7eb',
                shadowColor: '#000',
                shadowOpacity: isDark ? 0.25 : 0.12,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 4,
            } as ViewStyle,

            rowBetween: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
            } as ViewStyle,

            rowCenter: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center'
            } as ViewStyle,

            center_row: {
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                flex: 1
            } as ViewStyle,

            chip: {
                paddingVertical: scaleSpace(6),
                paddingHorizontal: scaleSpace(12),
                borderRadius: 999,
                backgroundColor: isDark ? '#1f2937' : '#e5e7eb',
                alignSelf: 'flex-start'
            } as ViewStyle,

            divider: {
                height: 1,
                backgroundColor: isDark ? '#1f2937' : '#e5e7eb',
                width: '100%'
            } as ViewStyle

        }
    }
    
    
} 


const styles = StyleSheet.create({
    bg: {

    },
    container: {
        borderRadius: 8
    },
    filled_color_container: {
        borderRadius: 8,
    }
})
