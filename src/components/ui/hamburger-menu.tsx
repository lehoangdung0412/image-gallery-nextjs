"use client";
import { Box, Button } from "@chakra-ui/react";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import NextLink from "next/link";
import { ReactNode } from "react";

type HamburgerMenuProps = {
    isVisible: boolean;
    onHamburgerMenuClick: (open: boolean) => void;
    isOpenHamburgerMenu: boolean;
    linkHref?: string;
    children?: ReactNode;
};

const HamburgerMenu = ({
    isVisible,
    onHamburgerMenuClick,
    isOpenHamburgerMenu,
    linkHref,
    children,
}: HamburgerMenuProps) => {
    const handleClick = () => {
        onHamburgerMenuClick(!isOpenHamburgerMenu);
    };

    const icon = isOpenHamburgerMenu ? <AiOutlineClose color="black" /> : <RxHamburgerMenu color="black" />;
    const buttonStyles = {
        _focus: { outline: "none" },
        padding: "10px",
        background: "white",
        transition: "transform 0.3s ease-in-out",
        transform: isOpenHamburgerMenu ? "rotate(90deg)" : "rotate(0deg)",
    };

    return (
        <Box
            as="header"
            position="fixed"
            top={0}
            height="80px"
            w="10%"
            bg="white"
            color="black"
            display="flex"
            alignItems="center"
            px={2}
            zIndex={3}
            transition="transform 0.1s ease-in-out"
            transform={isVisible ? "translateY(0)" : "translateY(-100%)"}
        >
            {linkHref ? (
                <NextLink href={linkHref} passHref legacyBehavior>
                    <a tabIndex={-1}>
                        <Button aria-label="Go to link" {...buttonStyles}>
                            {children ?? icon}
                        </Button>
                    </a>
                </NextLink>
            ) : (
                <Button onClick={handleClick} {...buttonStyles}>
                    {children ?? icon}
                </Button>
            )}
        </Box>
    );
};

export default HamburgerMenu;
