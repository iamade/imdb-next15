"use client";

import { MdLightMode, MdDarkMode, MdBrightnessLow, MdPalette } from "react-icons/md";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function DarkModeSwitch() {
   const { theme, setTheme, resolvedTheme, themes } = useTheme();
  // const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="w-6 h-6 bg-gray-200 dark:bg-gray-600 rounded animate-pulse"></div>
    );
  }


    return (
    <div className="relative group">
      <MdPalette className="text-xl cursor-pointer hover:text-amber-500 transition-colors"/>

      <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        {themes.map((themeOption) => (
          <button
            key={themeOption}
            onClick={() => setTheme(themeOption)}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-md last:rounded-b-md ${
              theme === themeOption ? 'bg-amber-100 dark:bg-amber-900' : ''
            }`}
          >
            <div className="flex items-center gap-2">
              {themeOption === 'light' && <MdLightMode />}
              {themeOption === 'dark' && <MdDarkMode />}
              {themeOption === 'system' && <MdBrightnessLow />}
              <span className="capitalize">{themeOption}</span>
            </div>
          </button>
        ))}
      </div>

    </div>
  )

  // const themes = [
  //   { name: 'light', icon: MdLightMode},
  //   { name: 'dark', icon: MdDarkMode},
  //   { name: 'blue', icon: MdBrightnessLow},
  //   { name: 'green', icon: MdBrightnessLow},
  //   { name: 'purple', icon: MdBrightnessLow},
  // ];



  // return (
  //   <div className="flex gap-2">
  //     {themes.map(({name, icon: Icon}) => (
  //       <Icon 
  //       key={name} 
  //       onClick={() => setTheme(name)}
  //       className={`text-xl cursor-pointer hover:text-amber-500 transition-colors ${
  //         theme === name ? 'text-amber-500' : ''}`}
  //       />
      
  //     ))}
  //   </div>
  // );

  // return (
  //   <div>
  //     {resolvedTheme === "dark" ? (
  //       <MdLightMode
  //         onClick={() => setTheme("light")}
  //         className="text-xl cursor-pointer hover:text-amber-500 transition-colors"
  //       />
  //     ) : (
  //       <MdDarkMode
  //         onClick={() => setTheme("dark")}
  //         className="text-xl cursor-pointer hover:text-amber-500 transition-colors"
  //       />
  //     )}
  //   </div>
  // );




}
