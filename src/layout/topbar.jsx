import { GraduationCap, Users, Book, Trophy, Brain, GamepadIcon } from 'lucide-react';
import Marquee from "react-fast-marquee";

const bannerItems = [
    { icon: GraduationCap, text: 'Beer Industry Learning Hub' },
    { icon: Users, text: 'Learn From Industry Leaders' },
    { icon: Book, text: 'Practical Beer Skills Training' },
    { icon: GamepadIcon, text: 'Interactive Gamified Challenges' },
    { icon: Brain, text: 'Boost Your Beer Knowledge' },
    { icon: Trophy, text: 'Interactive Gamified Challenges' },
];

const TopBanner = () => {
    return (
        <div className="bg-primary text-white ">
            <Marquee>
                <div className="flex px-4 py-2 animate-scroll">
                    {bannerItems.map((item, index) => (
                        <div key={index} className="flex items-center mx-4">
                            <item.icon className="w-4 h-4 mr-2" />
                            <span className="text-sm">{item.text}</span>
                        </div>
                    ))}
                </div>
            </Marquee>

        </div>
    );
};

export default TopBanner;