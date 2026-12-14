import { DjinniName } from "../data/djinn/enums";
import { type DjinniManager } from "../data/djinn/manager";
import { Djinni } from "../data/djinn/model";
import { SpriteId } from "../data/enums";
import { MapCodeEntry } from "../data/map_code/enums";
import { type MapCodeManager } from "../data/map_code/manager";
import { MapCode } from "../data/map_code/model";

/**
 * Changes map code for Djinn sprites to show the correct Djinni elements.
 * @param mapCode The `MapCodeManager` instance to apply this patch to
 * @param djinn The `DjinniManager` instance of the currently generating seed
 */
export function applyDjinnDisplay(mapCode : MapCodeManager, djinn : DjinniManager) 
{
    applyWorldMap(mapCode, djinn);
    applyKandorean(mapCode, djinn);
    applySeaGodShrine(mapCode, djinn);
    applyDehkanPlateau(mapCode, djinn);
    applyMadra(mapCode, djinn);
    applyMikasalla(mapCode, djinn);
    applyGaroh(mapCode, djinn);
    applyYampiDesert(mapCode, djinn);
    applyGondowanCliffs(mapCode, djinn);
    applyKibomboMountains(mapCode, djinn);
    applyGabomba(mapCode, djinn);
    applyApojii(mapCode, djinn);
    applyIsletCave(mapCode, djinn);
    applyTaopoSwamp(mapCode, djinn);
    applyAquaRock(mapCode, djinn);
    applyIzumo(mapCode, djinn);
    applyLemuria(mapCode, djinn);
    applyTundaria(mapCode, djinn);
    applyWesternSea(mapCode, djinn);
    applyMagmaRock(mapCode, djinn);
    applyAttekaInlet(mapCode, djinn);
    applyContigo(mapCode, djinn);
    applyShamanVillage(mapCode, djinn);
    applyJupiterLighthouse(mapCode, djinn);
    applyLoho(mapCode, djinn);
    applyProx(mapCode, djinn);
    applyMarsLighthouse(mapCode, djinn);
    applyTreasureIsle(mapCode, djinn);
}

function applyWorldMap(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.WORLD_MAP)!;
    inst.hasChanged = true;

    const mappedEcho = djinn.getMapped(DjinniName.ECHO)!;
    const mappedIron = djinn.getMapped(DjinniName.IRON)!;
    const mappedPetra = djinn.getMapped(DjinniName.PETRA)!;
    const mappedSour = djinn.getMapped(DjinniName.SOUR)!;
    const mappedChill = djinn.getMapped(DjinniName.CHILL)!;
    const mappedCore = djinn.getMapped(DjinniName.CORE)!;
    const mappedWheeze = djinn.getMapped(DjinniName.WHEEZE)!;

    inst.data.writeByte(0x110C, mappedEcho.flag);
    inst.data.writeByte(0x1F12, mappedEcho.element);
    inst.data.writeByte(0x1F14, mappedEcho.idInSet);
    inst.data.writeByte(0x1F1C, mappedEcho.element);
    inst.data.writeByte(0x1F1E, mappedEcho.idInSet);
    inst.data.writeByte(0x22CE, mappedEcho.ability - 0xFF);
    inst.data.writeByte(0x2542, mappedEcho.element);
    inst.data.writeByte(0x2544, mappedEcho.idInSet);
    writeNpcTable(inst, mappedEcho, 0x6350);

    inst.data.writeByte(0x7C, mappedIron.id);
    writeNpcTable(inst, mappedIron, 0x6368);
    inst.data.writeHalfword(0x67F6, mappedIron.flag);

    inst.data.writeByte(0x20C, mappedPetra.id);
    writeNpcTable(inst, mappedPetra, 0x63C8);
    inst.data.writeHalfword(0x6826, mappedPetra.flag);

    inst.data.writeByte(0xE0, mappedSour.id);
    writeNpcTable(inst, mappedSour, 0x6380);
    inst.data.writeHalfword(0x6802, mappedSour.flag);

    inst.data.writeByte(0x144, mappedChill.id);
    writeNpcTable(inst, mappedChill, 0x6398);
    inst.data.writeHalfword(0x680E, mappedChill.flag);

    inst.data.writeByte(0x270, mappedCore.id);
    writeNpcTable(inst, mappedCore, 0x63E0);
    inst.data.writeHalfword(0x6832, mappedCore.flag);

    inst.data.writeByte(0x1A8, mappedWheeze.id);
    writeNpcTable(inst, mappedWheeze, 0x63B0);
    inst.data.writeHalfword(0x681A, mappedWheeze.flag);
}

function applyKandorean(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.KANDOREAN_TEMPLE)!;
    inst.hasChanged = true;

    const mappedFog = djinn.getMapped(DjinniName.FOG)!;

    inst.data.writeByte(0x284, mappedFog.id);
    writeNpcTable(inst, mappedFog, 0x5AF0);
}

function applySeaGodShrine(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.SHRINE_OF_THE_SEA_GOD)!;
    inst.hasChanged = true;

    const mappedBreath = djinn.getMapped(DjinniName.BREATH)!;

    inst.data.writeByte(0x2DE, mappedBreath.id);
    inst.data.writeByte(0x2D62, mappedBreath.flag);
    inst.data.writeByte(0x3464, mappedBreath.flag);
    inst.data.writeByte(0x4100, SpriteId.VENUS_DJINNI + mappedBreath.element);
    writeNpcTable(inst, mappedBreath, 0x4358);
}

function applyDehkanPlateau(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.DEHKAN_PLATEAU)!;
    inst.hasChanged = true;

    const mappedCannon = djinn.getMapped(DjinniName.CANNON)!;

    inst.data.writeByte(0x119A, mappedCannon.id);
    inst.data.writeHalfword(0x4958, SpriteId.VENUS_DJINNI + mappedCannon.element);
    inst.data.writeHalfword(0x4C58, SpriteId.VENUS_DJINNI + mappedCannon.element);
    inst.data.writeHalfword(0x4DF0, SpriteId.VENUS_DJINNI + mappedCannon.element);
    writeNpcTable(inst, mappedCannon, 0x4EE0);
}

function applyMadra(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.MADRA_BUILDINGS)!;
    inst.hasChanged = true;

    const mappedChar = djinn.getMapped(DjinniName.CHAR)!;

    inst.data.writeByte(0x127E, mappedChar.element);
    inst.data.writeByte(0x1280, mappedChar.idInSet);
    inst.data.writeHalfword(0x23D8, SpriteId.VENUS_DJINNI + mappedChar.element);
    writeNpcTable(inst, mappedChar, 0x2618);
}

function applyMikasalla(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.MIKASALLA)!;
    inst.hasChanged = true;

    const mappedSpark = djinn.getMapped(DjinniName.SPARK)!;

    inst.data.writeByte(0x150, mappedSpark.element);
    inst.data.writeByte(0x152, mappedSpark.idInSet);
    writeNpcTable(inst, mappedSpark, 0x1090);
}

function applyGaroh(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.GAROH)!;
    inst.hasChanged = true;

    const mappedEther = djinn.getMapped(DjinniName.ETHER)!;

    inst.data.writeByte(0x4DB0, mappedEther.element);
    inst.data.writeByte(0x4DB2, mappedEther.idInSet);
    writeNpcTable(inst, mappedEther, 0x5C7C);
}

function applyYampiDesert(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const instDesert = mapCode.get(MapCodeEntry.YAMPI_DESERT)!;
    const instCave = mapCode.get(MapCodeEntry.YAMPI_DESERT_CAVE)!;
    instDesert.hasChanged = true;
    instCave.hasChanged = true;

    const mappedCrystal = djinn.getMapped(DjinniName.CRYSTAL)!;
    const mappedBlitz = djinn.getMapped(DjinniName.BLITZ)!;

    instDesert.data.writeByte(0x284, mappedBlitz.id);
    writeNpcTable(instDesert, mappedBlitz, 0x4D0C);

    instCave.data.writeByte(0xCFA, mappedCrystal.id);
    instCave.data.writeByte(0x1730, mappedCrystal.flag);
    writeNpcTable(instCave, mappedCrystal, 0x1CF0);
}

function applyGondowanCliffs(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.GONDOWAN_CLIFFS)!;
    inst.hasChanged = true;

    const mappedKindle = djinn.getMapped(DjinniName.KINDLE)!;

    inst.data.writeByte(0x5C, mappedKindle.id);
    writeNpcTable(inst, mappedKindle, 0x18C4);
}

function applyKibomboMountains(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.KIBOMBO_MOUNTAINS)!;
    inst.hasChanged = true;

    const mappedWaft = djinn.getMapped(DjinniName.WAFT)!;

    inst.data.writeByte(0x3C, mappedWaft.id);
    writeNpcTable(inst, mappedWaft, 0x16E0);
}

function applyGabomba(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const instStatue = mapCode.get(MapCodeEntry.GABOMBA_STATUE)!;
    const instCatacombs = mapCode.get(MapCodeEntry.GABOMBA_CATACOMBS)!;
    instStatue.hasChanged = true;
    instCatacombs.hasChanged = true;

    const mappedSteel = djinn.getMapped(DjinniName.STEEL)!;
    const mappedMud = djinn.getMapped(DjinniName.MUD)!;

    instStatue.data.writeByte(0x284, mappedSteel.id);
    writeNpcTable(instStatue, mappedSteel, 0x649C);

    instCatacombs.data.writeByte(0x3C, mappedMud.id);
    writeNpcTable(instCatacombs, mappedMud, 0x13A8);
}

function applyApojii(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.APOJII_ISLANDS)!;
    inst.hasChanged = true;

    const mappedHaze = djinn.getMapped(DjinniName.HAZE)!;

    inst.data.writeByte(0x340, mappedHaze.element);
    inst.data.writeByte(0x342, mappedHaze.idInSet);
    writeNpcTable(inst, mappedHaze, 0x2488);
}

function applyIsletCave(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.ISLET_CAVE)!;
    inst.hasChanged = true;

    const mappedMeld = djinn.getMapped(DjinniName.MELD)!;
    const mappedSerac = djinn.getMapped(DjinniName.SERAC)!;

    inst.data.writeByte(0x3B4, mappedMeld.id);
    writeNpcTable(inst, mappedMeld, 0x1710);

    inst.data.writeByte(0x3C0, mappedSerac.id);
    inst.data.writeByte(0x718, mappedSerac.flag);
    writeNpcTable(inst, mappedSerac, 0x1758);
}

function applyTaopoSwamp(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.TAOPO_SWAMP)!;
    inst.hasChanged = true;

    const mappedFlower = djinn.getMapped(DjinniName.FLOWER)!;

    inst.data.writeByte(0x3C, mappedFlower.id);
    inst.data.writeByte(0x13F4, mappedFlower.flag);
    writeNpcTable(inst, mappedFlower, 0x2D2C);
    writeNpcTable(inst, mappedFlower, 0x2D5C);
}

function applyAquaRock(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.AQUA_ROCK_INTERIOR)!;
    inst.hasChanged = true;

    const mappedSteam = djinn.getMapped(DjinniName.STEAM)!;

    inst.data.writeByte(0x340, mappedSteam.id);
    writeNpcTable(inst, mappedSteam, 0x4778);
}

function applyIzumo(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.IZUMO_BUILDINGS)!;
    inst.hasChanged = true;

    const mappedCoal = djinn.getMapped(DjinniName.COAL)!;

    inst.data.writeByte(0x1FA2, mappedCoal.element);
    inst.data.writeByte(0x1FA4, mappedCoal.idInSet);
    writeNpcTable(inst, mappedCoal, 0x2F48);
}

function applyLemuria(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.LEMURIA_DOCKS)!;
    inst.hasChanged = true;

    const mappedRime = djinn.getMapped(DjinniName.RIME)!;

    inst.data.writeByte(0x3C, mappedRime.element);
    inst.data.writeByte(0x3E, mappedRime.idInSet);
    writeNpcTable(inst, mappedRime, 0x1B04);
}

function applyTundaria(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.TUNDARIA_TOWER)!;
    inst.hasChanged = true;

    const mappedReflux = djinn.getMapped(DjinniName.REFLUX)!;

    inst.data.writeByte(0x28E, mappedReflux.id);
    inst.data.writeByte(0x1526, mappedReflux.flag);
    writeNpcTable(inst, mappedReflux, 0x3660);
}

function applyWesternSea(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.WESTERN_SEA_SETTLEMENTS)!;
    inst.hasChanged = true;

    const mappedGel = djinn.getMapped(DjinniName.GEL)!;
    const mappedTinder = djinn.getMapped(DjinniName.TINDER)!;
    const mappedLuff = djinn.getMapped(DjinniName.LUFF)!;

    inst.data.writeByte(0x284, mappedGel.element);
    inst.data.writeByte(0x286, mappedGel.idInSet);
    writeNpcTable(inst, mappedGel, 0x280C);

    inst.data.writeByte(0x294, mappedTinder.element);
    inst.data.writeByte(0x296, mappedTinder.idInSet);
    writeNpcTable(inst, mappedTinder, 0x259C);

    inst.data.writeByte(0x2A4, mappedLuff.element);
    inst.data.writeByte(0x2A6, mappedLuff.idInSet);
    writeNpcTable(inst, mappedLuff, 0x277C);
}

function applyMagmaRock(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.MAGMA_ROCK_INTERIOR)!;
    inst.hasChanged = true;

    const mappedTorch = djinn.getMapped(DjinniName.TORCH)!;
    const mappedFury = djinn.getMapped(DjinniName.FURY)!;

    inst.data.writeByte(0x5A4, mappedTorch.element);
    inst.data.writeByte(0x5A6, mappedTorch.idInSet);
    writeNpcTable(inst, mappedTorch, 0x5948);

    inst.data.writeByte(0x598, mappedFury.id);
    writeNpcTable(inst, mappedFury, 0x5A20);
}

function applyAttekaInlet(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.ATTEKA_INLET)!;
    inst.hasChanged = true;

    const mappedGeode = djinn.getMapped(DjinniName.GEODE)!;

    inst.data.writeByte(0x3C, mappedGeode.element);
    inst.data.writeByte(0x3E, mappedGeode.idInSet);
    inst.data.writeByte(0x7C8, mappedGeode.flag);
    writeNpcTable(inst, mappedGeode, 0x162C);
    writeNpcTable(inst, mappedGeode, 0x16EC);
}

function applyContigo(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.CONTIGO)!;
    inst.hasChanged = true;

    const mappedSalt = djinn.getMapped(DjinniName.SALT)!;
    const mappedShine = djinn.getMapped(DjinniName.SHINE)!;

    inst.data.writeByte(0x5FC, mappedSalt.element);
    inst.data.writeByte(0x5FE, mappedSalt.idInSet);
    inst.data.writeByte(0x14D6, mappedSalt.flag);
    writeNpcTable(inst, mappedSalt, 0x4D48);

    inst.data.writeByte(0x60C, mappedShine.element);
    inst.data.writeByte(0x60E, mappedShine.idInSet);
    writeNpcTable(inst, mappedShine, 0x4D60);
}

function applyShamanVillage(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const instCave = mapCode.get(MapCodeEntry.SHAMAN_VILLAGE_CAVE)!;
    const instVillage = mapCode.get(MapCodeEntry.SHAMAN_VILLAGE)!;
    const instTrial = mapCode.get(MapCodeEntry.TRIAL_ROAD)!;
    instCave.hasChanged = true;
    instVillage.hasChanged = true;
    instTrial.hasChanged = true;

    const mappedEddy = djinn.getMapped(DjinniName.EDDY)!;
    const mappedAroma = djinn.getMapped(DjinniName.AROMA)!;
    const mappedGasp = djinn.getMapped(DjinniName.GASP)!;

    instCave.data.writeByte(0x324, mappedEddy.id);
    instCave.data.writeByte(0xE48, mappedEddy.flag);
    writeNpcTable(instCave, mappedEddy, 0x13A0);

    instVillage.data.writeByte(0x284, mappedAroma.element);
    instVillage.data.writeByte(0x286, mappedAroma.idInSet);
    writeNpcTable(instVillage, mappedAroma, 0x5680);

    instTrial.data.writeByte(0x3C, mappedGasp.id);
    instTrial.data.writeByte(0x18E, mappedGasp.flag);
    instTrial.data.writeByte(0x1E4, mappedGasp.flag);
    instTrial.data.writeByte(0x1EB2, mappedGasp.flag);
    instTrial.data.writeByte(0x3BF0, mappedGasp.flag);
    writeNpcTable(instTrial, mappedGasp, 0x6ED4);
}

function applyJupiterLighthouse(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.JUPITER_LIGHTHOUSE_EAST_WING_A)!;
    inst.hasChanged = true;

    const mappedWhorl = djinn.getMapped(DjinniName.WHORL)!;

    inst.data.writeByte(0x3C, mappedWhorl.id);
    writeNpcTable(inst, mappedWhorl, 0x3374);
}

function applyLoho(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.LOHO)!;
    inst.hasChanged = true;

    const mappedLull = djinn.getMapped(DjinniName.LULL)!;

    inst.data.writeByte(0x3C, mappedLull.element);
    inst.data.writeByte(0x3E, mappedLull.idInSet);
    writeNpcTable(inst, mappedLull, 0x1A08);
}

function applyProx(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.PROX)!;
    inst.hasChanged = true;

    const mappedMold = djinn.getMapped(DjinniName.MOLD)!;
    const mappedDew = djinn.getMapped(DjinniName.DEW)!;

    inst.data.writeByte(0x284, mappedMold.element);
    inst.data.writeByte(0x286, mappedMold.idInSet);
    inst.data.writeByte(0x1780, mappedMold.flag);
    inst.data.writeByte(0x2784, mappedMold.flag);
    inst.data.writeByte(0x298C, mappedMold.flag);
    writeNpcTable(inst, mappedMold, 0x4ED4);
    writeNpcTable(inst, mappedMold, 0x503C);

    inst.data.writeByte(0x294, mappedDew.element);
    inst.data.writeByte(0x296, mappedDew.idInSet);
    writeNpcTable(inst, mappedMold, 0x51EC);
    writeNpcTable(inst, mappedMold, 0x539C);
}

function applyMarsLighthouse(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.MARS_LIGHTHOUSE)!;
    inst.hasChanged = true;

    const mappedBalm = djinn.getMapped(DjinniName.BALM)!;
    const mappedFugue = djinn.getMapped(DjinniName.FUGUE)!;

    inst.data.writeByte(0x48, mappedFugue.id);
    writeNpcTable(inst, mappedFugue, 0x5B9C);

    inst.data.writeByte(0x54, mappedBalm.id);
    writeNpcTable(inst, mappedBalm, 0x5E24);
}

function applyTreasureIsle(mapCode : MapCodeManager, djinn : DjinniManager)
{
    const inst = mapCode.get(MapCodeEntry.TREASURE_ISLE)!;
    inst.hasChanged = true;

    const mappedBane = djinn.getMapped(DjinniName.BANE)!;
    const mappedGale = djinn.getMapped(DjinniName.GALE)!;

    inst.data.writeByte(0x868, mappedGale.id);
    writeNpcTable(inst, mappedGale, 0x166C);

    inst.data.writeByte(0x874, mappedBane.element);
    inst.data.writeByte(0x876, mappedBane.idInSet);
    writeNpcTable(inst, mappedBane, 0x16B4);
}

function writeNpcTable(mapCodeInst : MapCode, djinni : Djinni, addr : number)
{
    mapCodeInst.data.writeHalfword(addr, SpriteId.VENUS_DJINNI + djinni.element);
    mapCodeInst.data.writeHalfword(addr + 2, djinni.flag);
}