import { useEffect, useState } from "react"
import { getContact, getHero,getIntro } from "../apis/homeApis";


//=========================hero section ========================
export const useHero = () => {
    const [heroData, setHeroData] = useState(null);
    const loadHero = async() => {
        const res = await getHero();
        setHeroData(res.data.Hero[0])
    }
    useEffect(() => {loadHero()} , []);
    return {loadHero, heroData}
}

//==========================intro section=======================
export const useIntro = () => {
    const [introData, setIntroData] = useState(null);
    const loadIntro = async () => {
        const res = await getIntro();
        setIntroData(res.data.intro[0])
    }
    useEffect(() => {loadIntro()}, []);
    return {loadIntro, introData}
}
//======================contact section===========================
export const useContact = () => {
    const [contactData, setContactData] = useState(null);
    const loadContact = async () => {
        const res = await getContact();
        setContactData(res.data.contact[0])
    }
    useEffect(() => {loadContact()},[])
    return {loadContact, contactData}
}