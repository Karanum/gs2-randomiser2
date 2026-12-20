import { SpriteId } from "../data/enums";
import { MapCodeEntry } from "../data/map_code/enums";
import { EventBuilder, NpcBuilder } from "../data/map_code/model";
import { BOX, END, LINE } from "../data/text/control_characters";
import type { RomData } from "../rom";
import { getAssemblyExport, getAssemblyScript } from "../script_util";
import { Setting } from "../settings/enums";
import type { SettingsObject } from "../settings/settings";

const patchIdejimaNewGame = getAssemblyScript('character_shuffle/idejima_setup');
const patchIdejimaShowShebaItem = getAssemblyScript('character_shuffle/idejima_show_sheba_item');
const patchIdejimaGiveShebaItem = getAssemblyScript('character_shuffle/idejima_give_sheba_item');
const patchKibomboStopPiersLeaving = getAssemblyScript('character_shuffle/kibombo_stop_piers_leaving');
const patchKibomboShowPiersItem = getAssemblyScript('character_shuffle/kibombo_show_piers_item');
const patchKibomboGivePiersItem = getAssemblyScript('character_shuffle/kibombo_give_piers_item');
const patchContigoShowItem = getAssemblyScript('character_shuffle/contigo_show_item');
const patchContigoGiveItem = getAssemblyScript('character_shuffle/contigo_give_item');

const exportAddPsuedoItem = getAssemblyExport('legacy_randomiser_logic', 'function_addPseudoItem');
const exportAddItemWithText = getAssemblyExport('legacy_randomiser_logic', 'function_addItemWithText');
const exportAddCharacterItem = getAssemblyExport('legacy_randomiser_logic', 'function_addCharacterItem');
const exportAddMappedItem = getAssemblyExport('legacy_randomiser_logic', 'function_addMappedItem');
const exportAddDjinni = getAssemblyExport('legacy_randomiser_logic', 'injection_addDjinni') - 0x08000000;
const exportAddDjinniQueue = getAssemblyExport('legacy_randomiser_logic', 'function_djinniOverflowQueue');
const exportInitParty = getAssemblyExport('legacy_randomiser_logic', 'function_initStartingParty') - 0x08000000;

const exportContigoThunks = getAssemblyExport('character_shuffle/contigo_give_item', 'thunk_addItem') - 0x02008000;
const exportIdejimaThunks = getAssemblyExport('character_shuffle/idejima_give_sheba_item', 'thunk_addItem') - 0x02008000;
const exportIdejimaSetupThunks = getAssemblyExport('character_shuffle/idejima_setup', 'thunk_addPartyMember') - 0x02008000;
const exportKibomboThunks = getAssemblyExport('character_shuffle/kibombo_give_piers_item', 'thunk_addItem') - 0x02008000;
const exportShowShebaItem = getAssemblyExport('character_shuffle/idejima_show_sheba_item', 'inject_objectId') - 0x02008000;
const exportGiveShebaItem = getAssemblyExport('character_shuffle/idejima_give_sheba_item', 'inject_objectId') - 0x02008000;

const npcItemDisplayGeneric = new NpcBuilder(SpriteId.ITEM_DISPLAY);
const npcItemDisplayIdejima = npcItemDisplayGeneric.setFlag(0xD06).setPosition(0x38, 0, 0x2C0).build();
const npcItemDisplayKibombo = npcItemDisplayGeneric.setFlag(0xD07).setPosition(0x80, 0, 0x170).build();
const npcItemDisplayContigo1 = npcItemDisplayGeneric.setFlag(0xD00).setPosition(0x78, 0, 0x160).build();
const npcItemDisplayContigo2 = npcItemDisplayGeneric.setFlag(0xD01).setPosition(0x90, 0, 0x160).build();
const npcItemDisplayContigo3 = npcItemDisplayGeneric.setFlag(0xD02).setPosition(0xA8, 0, 0x160).build();
const npcItemDisplayContigo4 = npcItemDisplayGeneric.setFlag(0xD03).setPosition(0xC0, 0, 0x160).build();
const eventItemDisplayKibombo = new EventBuilder().asNpc(0x1A, 0x02009319).setFlag(0xD07).build();
const eventItemDisplayContigo1 = new EventBuilder().asNpc(8, 0x02009D98).setFlag(0xD00).build();
const eventItemDisplayContigo2 = new EventBuilder().asNpc(8, 0x02009D98).setFlag(0xD01).build();
const eventItemDisplayContigo3 = new EventBuilder().asNpc(8, 0x02009D98).setFlag(0xD02).build();
const eventItemDisplayContigo4 = new EventBuilder().asNpc(8, 0x02009D98).setFlag(0xD03).build();


export function applyCharacterShufflePatch(rom : RomData, settings : SettingsObject)
{
    const worldMap = rom.mapCode.get(MapCodeEntry.WORLD_MAP)!;
    const idejima = rom.mapCode.get(MapCodeEntry.IDEJIMA)!;
    const kibombo = rom.mapCode.get(MapCodeEntry.KIBOMBO)!;
    const contigo = rom.mapCode.get(MapCodeEntry.CONTIGO)!;
    worldMap.hasChanged = true;
    idejima.hasChanged = true;
    kibombo.hasChanged = true;
    contigo.hasChanged = true;

    // Register new icons for the character items
    rom.abilityIcons.registerCharacterIcons();

    // Replace default Djinn overflow assignment with a queue-based system
    rom.writeLinkedJump(exportAddDjinni, exportAddDjinniQueue);

    // Don't add Jenna and Sheba when starting a new game
    rom.writeHalfword(exportInitParty + 0x6, 0xE004);
    rom.writeHalfword(exportInitParty + 0x18, 0xE004);

    // Update Idejima map code with different New Game handling
    idejima.data.writeBlock(0x2FD4, patchIdejimaNewGame);
    idejima.data.writeHalfword(0x2F50, 0x2302);         // mov r3, #0x2
    idejima.data.writeHalfword(0x2F80, 0x0009);         // nop

    // Prevent Piers from leaving the party in Kibombo
    kibombo.data.writeHalfword(0x7AE, 0xE007);          // b #0x020087C0
    kibombo.data.writeBlock(0xC90, patchKibomboStopPiersLeaving);
    kibombo.data.writeHalfword(0x5256, 0xE008);         // b #0x0200D26A

    // Update Idejima map code to replace Jenna and Sheba with items
    const eventId = 10 + settings[Setting.ENABLE_AVOID_TOGGLE] + settings[Setting.ENABLE_HINTS];
    const npcAddr = 0x3874 + 0x18 * (eventId - 10);
    const eventAddr = 0x394C + 0x18 * (eventId - 10);
    idejima.data.expandAt(eventAddr, 0xC);
    idejima.data.writeBlock(npcAddr, npcItemDisplayIdejima);
    idejima.data.writeBlock(eventAddr, 
        new EventBuilder().asNpc(eventId, 0x020082B5).setFlag(0xD06).build()
    );

    idejima.writeLinkedJump(0x2ECA, 0x020080F0);
    idejima.data.writeBlock(0xF0, patchIdejimaShowShebaItem);
    idejima.data.writeBlock(0x2B4, patchIdejimaGiveShebaItem);
    idejima.data.writeByte(exportShowShebaItem, eventId);
    idejima.data.writeByte(exportGiveShebaItem, eventId);
    idejima.data.writeWord(exportIdejimaThunks + 0x4, exportAddItemWithText + 1);
    idejima.data.writeWord(exportIdejimaThunks + 0xC, exportAddPsuedoItem + 1);
    idejima.data.writeWord(exportIdejimaSetupThunks + 0x4, exportAddCharacterItem + 1);
    idejima.data.writeWord(exportIdejimaSetupThunks + 0xC, exportAddMappedItem + 1);

    // Update Kibombo map code to replace Piers with an item
    kibombo.data.writeBlock(0x6C48, npcItemDisplayKibombo);
    kibombo.data.writeBlock(0x7590, eventItemDisplayKibombo);

    kibombo.data.writeBlock(0x7C8, patchKibomboShowPiersItem);
    kibombo.data.writeBlock(0x1318, patchKibomboGivePiersItem);
    kibombo.data.writeHalfword(0x2050, 0x4770);         // bx lr
    kibombo.data.writeHalfword(0x3DEE, 0xE15C);         // b #0x0200C0AA
    kibombo.writeLinkedJump(0x55DE, 0x020087C8);
    kibombo.data.writeWord(exportKibomboThunks + 0x4, exportAddItemWithText + 1);
    kibombo.data.writeWord(exportKibomboThunks + 0xC, exportAddPsuedoItem + 1);

    // Update Contigo map code to replace Isaac's party with items
    contigo.data.writeBlock(0x5228, npcItemDisplayContigo1);
    contigo.data.writeBlock(0x5240, npcItemDisplayContigo2);
    contigo.data.writeBlock(0x5258, npcItemDisplayContigo3);
    contigo.data.writeBlock(0x5270, npcItemDisplayContigo4);
    contigo.setFinalNpcEntry(0x5288);
    contigo.data.writeBlock(0x5E7C, eventItemDisplayContigo1);
    contigo.data.writeBlock(0x5E88, eventItemDisplayContigo2);
    contigo.data.writeBlock(0x5E94, eventItemDisplayContigo3);
    contigo.data.writeBlock(0x5EA0, eventItemDisplayContigo4);

    contigo.data.writeHalfword(0x802, 0xE014);          // b #0x0200882E
    contigo.data.writeHalfword(0x1D50, 0x4770);         // bx lr
    contigo.data.writeBlock(0x1D54, patchContigoShowItem);
    contigo.data.writeBlock(0x1D98, patchContigoGiveItem);
    contigo.data.writeHalfword(0x374C, 0xE01A);         // b #0x0200B784
    contigo.writeLinkedJump(0x39F4, 0x02009D54);
    contigo.data.writeHalfword(0x39F8, 0xE042);         // b #0x0200BA80
    contigo.data.writeWord(exportContigoThunks + 0x4, exportAddItemWithText + 1);
    contigo.data.writeWord(exportContigoThunks + 0xC, exportAddPsuedoItem + 1);

    rom.text.set(0x2B5E, `The item is held in place${LINE}by a strange force.${BOX}`
                       + `Maybe igniting Jupiter Lighthouse${LINE}will make something happen?${END}`);

    // Update overworld map code to allow entering Atteka Inlet without watching the reunion cutscene
    worldMap.data.writeHalfword(0x996, 0xE109);         // b #0x02008BAC
}