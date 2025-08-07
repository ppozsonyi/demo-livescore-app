import { useCallback, useEffect, useState } from "react";
import { FlatList, ListRenderItemInfo, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

const DROPDOWN_ITEM_HEIGHT = 32;

const keyExtractor = (item: [string, string]) => item[0];

type Props = {
    value: string;
    options: Record<string, string>;
    onValueChange: (value: string) => void;
    style?: ViewStyle
}

const MatchdayPicker = ({ value, options, onValueChange, style }: Props) => {
    const dropdownHeight = useSharedValue(0);
    const [isOpened, setIsOpened] = useState(false);

    useEffect(() => {
        if (isOpened) {
            const itemCount = Object.keys(options).length;
            const visibleItems = Math.min(itemCount, 7);
            dropdownHeight.value = visibleItems * DROPDOWN_ITEM_HEIGHT;
        } else {
            dropdownHeight.value = 0;
        }
    }, [isOpened, options]);

    const onPress = () => {
        setIsOpened((prev) => !prev);
    }

    const onChange = useCallback((newValue: string) => {
        setIsOpened(false);
        onValueChange(newValue);
    }, [onValueChange]);

    const renderItem = useCallback(({ item: [key, label] }: ListRenderItemInfo<[string, string]>) => (
        <TouchableOpacity onPress={() => onChange(key)} style={styles.option}>
            <Text style={[styles.text, key === value ? styles.selectedColor : undefined]}>{label}</Text>
        </TouchableOpacity>
    ), [value, onChange]);

    const animatedStyle = useAnimatedStyle(() => ({
        height: withTiming(dropdownHeight.value, { duration: 300 }),
        opacity: withTiming(isOpened ? 1 : 0, { duration: 300 }),
    }));

    const iconAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: isOpened ? '180deg' : '0deg' }],
    }));

    return (
        <View style={[styles.wrapper, style]}>
            <TouchableOpacity onPress={onPress} style={styles.selected}>
                <Text style={[styles.text, styles.selectedColor]}>{options[value]}</Text>
                <Animated.Image
                    source={require('../assets/images/chevron.png')}
                    style={[styles.icon, iconAnimatedStyle]}
                />
            </TouchableOpacity>

            <Animated.View style={[styles.dropdown, animatedStyle]}>
                <FlatList
                    data={Object.entries(options)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                />
            </Animated.View>
        </View>
    )
}

export default MatchdayPicker;

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  selected: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#4d4a46',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a2fa37',
  },
  dropdown: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: '#4d4a46',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    zIndex: 1000,
  },
  option: {
    height: DROPDOWN_ITEM_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 16,
    color: '#fff',
  },
  selectedColor: {
    color: '#a2fa37',
  },
  icon: {
    width: 16,
    height: 16,
    tintColor: '#a2fa37',
  },
});