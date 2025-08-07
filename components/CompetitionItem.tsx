import { Competition } from "@/api/types";
import { useCreators, useFavoritesSelector } from "@/redux/hooks";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SvgUri } from "react-native-svg";
import { IconSymbol } from "./ui/IconSymbol";

const hitSlop = { top: 12, bottom: 12, left: 12, right: 12 }

const isSvgUri = (uri: string) => uri.endsWith('.svg');

type Props = Competition;

const CompetitionItem = ({ id, name, code, area, emblem }: Props) => {
    return (
        <Link href={{ pathname: "/competition", params: { id: code, name } }} asChild>
            <Pressable style={styles.container}>
                <FavoritesIcon id={id} />
                {isSvgUri(emblem) ? (
                    <SvgUri
                        uri={emblem}
                        width={172}
                        height={172}
                    />
                ) : (
                    <Image
                        source={{ uri: emblem }}
                        style={styles.emblem}
                        resizeMode="contain"
                    />
                )}
                <View style={styles.area}>
                    <SvgUri
                        uri={area.flag}
                        width={20}
                        height={20}
                    />
                    <Text style={styles.text}>
                        {area.code}
                    </Text>
                </View>
                <Text style={styles.name}>
                    {name}
                </Text>
            </Pressable>
        </Link>
    )
}

const FavoritesIcon = ({ id }: { id: number }) => {
    const favorites = useFavoritesSelector()
    const isFavorite = favorites.includes(id)

    const { addFavorite, removeFavorite } = useCreators()

    const onPress = () => {
        if (isFavorite) {
            removeFavorite(id)
        } else {
            addFavorite(id)
        }
    }

    return (
        <TouchableOpacity onPress={onPress} hitSlop={hitSlop} style={styles.favoriteIcon}>
            <IconSymbol size={24} name="star.fill" color={isFavorite ? "#a2fa37" : "gray"} />
        </TouchableOpacity>
    );
}

export default CompetitionItem;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 340,
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#a2fa37',
        backgroundColor: '#4d4a4a',
        gap: 16,
        marginHorizontal: 32,
    },
    emblem: {
        width: 172,
        height: 172
    },
    area: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
    },
    flag: {
        width: 16,
        height: 16
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff'
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center'
    },
    favoriteIcon: {
        position: 'absolute',
        top: 16,
        right: 16
    }
});