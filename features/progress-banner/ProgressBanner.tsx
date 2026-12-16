import { cvProgressSelector } from "@/store/appSlice";
import { cn } from "@/lib/utils";
import { FaCode } from "react-icons/fa6";
import { HiOutlineDocumentText } from "react-icons/hi";
import { HiMiniComputerDesktop } from "react-icons/hi2";
import { LuGraduationCap } from "react-icons/lu";
import { TbTie } from "react-icons/tb";
import { useSelector } from "react-redux";
import Image from "next/image";
import { useOpenDirectModal } from "@/features/modals/useOpenModal";

const ProgressItem: React.FC<
  React.ComponentProps<"div"> & { active?: boolean }
> = ({ active = false, onClick, className, children, ...rest }) => {
  return (
    <div
      onClick={active ? onClick : undefined}
      className={cn(
        "flex size-[30px] items-center justify-center rounded-sm outline-2",
        active
          ? "mb-1 cursor-pointer bg-game-purple text-black opacity-100 outline-black/80 shadow-[0px_4px_2px_black] hover:bg-game-purple-hover"
          : "mb-0 cursor-default bg-transparent text-white outline-white/60 opacity-50",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

export const ProgressBanner: React.FC<React.ComponentProps<"div">> = ({
  className,
  ...props
}) => {
  const cvProgress = useSelector(cvProgressSelector);

  const { openModal } = useOpenDirectModal();
  return (
    <div
      className={cn(
        "flex h-[50px] items-center gap-2 bg-game-banner px-4 text-white",
        className,
      )}
      {...props}
    >
      <div>
        <Image
          src="/character-sprites/down-1.png"
          alt="avatar"
          width={32}
          height={32}
          style={{ width: 32, height: 32 }}
        />
      </div>

      <p className="text-sm font-bold">
        CV:{" "}
        <span className="text-lg tracking-[-2px]">{cvProgress.length} / 5</span>
      </p>

      {/* summary */}
      <ProgressItem
        title="Professional summary"
        active={cvProgress.includes("summary")}
        onClick={() => openModal("cvSummary")}
      >
        <HiOutlineDocumentText size={18} />
      </ProgressItem>

      {/* skills */}
      <ProgressItem
        title="Technical skills"
        active={cvProgress.includes("skills")}
        onClick={() => openModal("skills")}
      >
        <HiMiniComputerDesktop size={19} />
      </ProgressItem>

      {/* experience */}
      <ProgressItem
        title="Professional experience"
        active={cvProgress.includes("experience")}
        onClick={() => openModal("experience")}
      >
        <TbTie size={18} />
      </ProgressItem>

      {/* projects */}
      <ProgressItem
        title="Personal projects"
        active={cvProgress.includes("projects")}
        onClick={() => openModal("projects")}
      >
        <FaCode size={19} />
      </ProgressItem>

      {/* education */}
      <ProgressItem
        title="Education"
        active={cvProgress.includes("education")}
        onClick={() => openModal("education")}
      >
        <LuGraduationCap size={19} />
      </ProgressItem>
    </div>
  );
};
