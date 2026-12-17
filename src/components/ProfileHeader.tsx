import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-gray-300 bg-gray-100 dark:border-gray-600 dark:bg-gray-800">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-semibold text-gray-500 dark:text-gray-300">
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-4 text-xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {profile.bio}
      </p>
    </header>
  );
}
