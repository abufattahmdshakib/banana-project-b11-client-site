import CountUp from "react-countup";


const stats = [
    {
        title: "Active Gardeners",
        image: "https://i.ibb.co/KpV9ZfSV/images-4.jpg",
        count: 1280,
        suffix: " + "
    },
    {
        title: "Garden Tips Shared",
        image: "https://i.ibb.co/B2dsPgJk/images-25.jpg",
        count: 845,
        suffix: " + "
    },
    {
        title: "Gardens Registered",
        image: "https://i.ibb.co/99zXDh0w/gardening-banner-template-design-23-2149411162.jpg",
        count: 24500,
        suffix: " + "
    },
    {
        title: "Community Events",
        image: "https://i.ibb.co/kgRF7Cm9/79c40d9ffbac4f3b626ed8bb646b9b04.jpg",
        count: 390,
        suffix: " + "
    },
];


export default function ExtraSectionsTow() {
    return (

        <div>
            {/* Section Header */}
            <div className="text-center mb-12 mt-6">
                <h2 className="text-4xl lg:text-4xl font-bold text-green-800">🌱 Community Achievements</h2>
                <p className="text-green-700 text-xl mt-2">Take a quick look at the inspiring statistics of our gardeners</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 gap-4  mb-12 lg:container lg:mx-auto">
                {stats.map((stat, index) => (

                    <div
                        key={index}
                        className=" rounded-2xl w-60 mx-auto bg-green-700 shadow-md flex items-center gap-4">
                        <div>
                            <div className="w-full object-fill p-2">
                                <img className="rounded-lg" src={stat.image} alt="" />
                            </div>
                            <div className="text-2xl text-white my-2 text-center font-bold">
                                <CountUp
                                    end={stat.count}
                                    duration={5}
                                    separator=","
                                    suffix={stat.suffix || " "}
                                    enableScrollSpy
                                    scrollSpyDelay={300}
                                />
                            </div>
                            <div className="text-white text-center mb-4 font-medium text-xl">{stat.title}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}