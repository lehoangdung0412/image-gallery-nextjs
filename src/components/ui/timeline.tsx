"use client";
import { Text, Timeline } from "@chakra-ui/react";
import { LuCheck } from "react-icons/lu";
import { bride, departure, engagement, groom, maison, preWedding } from "@/constants";
import { green900 } from "@/constants/colors";
import React, { JSX } from "react";

const TimelineEvent = ({
    onMenuItemClick,
    eventName,
    eventDate,
    eventDetail,
    icon,
    menuItem,
}: {
    onMenuItemClick: (menu: string) => void;
    eventName: string;
    eventDate: string;
    eventDetail: React.ReactNode;
    icon: JSX.Element;
    menuItem: string;
}) => (
    <Timeline.Item>
        <Timeline.Connector>
            <Timeline.Separator borderColor={green900} />
            <Timeline.Indicator outline="2px solid" outlineColor={green900} color="black" bg="white">
                {icon}
            </Timeline.Indicator>
        </Timeline.Connector>
        <Timeline.Content>
            <Timeline.Title
                onClick={() => onMenuItemClick(menuItem)}
                cursor="pointer"
                fontWeight="bold"
                color={green900}
                textDecoration="underline"
                textDecorationColor={green900}
            >
                {eventName}
            </Timeline.Title>
            <Timeline.Description fontWeight="bold">{eventDate}</Timeline.Description>
            <Text textStyle="sm">{eventDetail}</Text>
        </Timeline.Content>
    </Timeline.Item>
);

export const TimelineComponent = ({ onMenuItemClickAction }: { onMenuItemClickAction: (menu: string) => void }) => {
    return (
        <Timeline.Root px="15px" mt="20px" color="black" alignItems="center">
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Wedding at Maison De Charme"
                eventDate="10th Jan 2024"
                eventDetail={
                    <>
                        This is a small celebration to share the happy news with our friends and colleagues - something
                        we’ve put a lot of thought and effort into planning.
                        <Text as="span" display="flex" fontStyle="italic" fontWeight="bold">
                            {`\n`}
                            Thank you to everyone who has supported us and came to celebrate this special moment with
                            us.
                        </Text>
                    </>
                }
                icon={<LuCheck color={green900} />}
                menuItem={maison}
            />
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Wedding ceremony at the groom's house"
                eventDate="7th Jan 2024"
                eventDetail={
                    <>
                        <Text as="span" display="inline" fontStyle="italic" fontWeight="bold">
                            Thank you for being by my side throughout these past 10 years. After today, let’s continue
                            walking together through many more joyful decades to come.
                        </Text>
                    </>
                }
                icon={<LuCheck color={green900} />}
                menuItem={groom}
            />
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Wedding ceremony at the bride's house"
                eventDate="7th Jan 2024"
                eventDetail={
                    <>
                        Our wedding lasted two days in a row, and it left us totally exhausted. My wife said to me,
                        <Text as="span" display="inline" fontStyle="italic">
                            {" "}
                            “I only managed to sleep for an hour before waking up for makeup, but in that short sleep, I
                            dreamed of myself smiling with joy as you came to bring me home as your wife”{" "}
                        </Text>
                    </>
                }
                icon={<LuCheck color={green900} />}
                menuItem={bride}
            />
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Bride's departure ceremony"
                eventDate="6th Jan 2024"
                eventDetail="We are deeply grateful to our families, friends, and everyone who has supported us along the way"
                icon={<LuCheck color={green900} />}
                menuItem={departure}
            />
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Engagement ceremony wedding"
                eventDate="23rd Jul 2023"
                eventDetail={
                    <>
                        We prepared everything ourselves for our engagement ceremony.
                        <Text as="span" display="inline" fontStyle="italic">
                            {" "}
                            A continuation of our 10-year journey together, and the beginning of a new chapter filled
                            with happiness."
                        </Text>
                    </>
                }
                icon={<LuCheck color={green900} />}
                menuItem={engagement}
            />
            <TimelineEvent
                onMenuItemClick={onMenuItemClickAction}
                eventName="Pre-wedding"
                eventDate="22nd Apr 2023"
                eventDetail="A meaningful pre-wedding photoshoot trip in Đà Lạt by motorbike, and also the longest motorbike journey we've ever taken."
                icon={<LuCheck color={green900} />}
                menuItem={preWedding}
            />
        </Timeline.Root>
    );
};
