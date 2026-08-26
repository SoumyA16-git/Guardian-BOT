import { SlashCommandBuilder } from 'discord.js';

export const commands = [
    new SlashCommandBuilder()
        .setName('guardian')
        .setDescription('Guardian Bot Administration')
        .setDefaultMemberPermissions(0) // Requires Administrator natively natively

        .addSubcommand(sub => 
            sub.setName('set-spam-limit')
            .setDescription('Set how strict the bot should be (Lower = stricter)')
            .addIntegerOption(opt => opt.setName('score').setDescription('The point threshold').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('set-mute-time')
            .setDescription('Set how many minutes an auto-muted spammer stays muted')
            .addIntegerOption(opt => opt.setName('minutes').setDescription('Timeout duration in minutes').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('set-log-channel')
            .setDescription('Set the channel where bot will send spam alerts')
            .addChannelOption(opt => opt.setName('channel').setDescription('Mod alerts channel').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('whitelist-add')
            .setDescription('Whitelist a user so they are never auto-muted')
            .addUserOption(opt => opt.setName('target').setDescription('The user to whitelist').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('whitelist-remove')
            .setDescription('Remove a user from the whitelist')
            .addUserOption(opt => opt.setName('target').setDescription('The user to remove').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('mute-user')
            .setDescription('Manually mute a user immediately')
            .addUserOption(opt => opt.setName('target').setDescription('The user to mute').setRequired(true))
            .addIntegerOption(opt => opt.setName('minutes').setDescription('How many minutes to mute them').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('unmute-user')
            .setDescription('Remove a mute from a user')
            .addUserOption(opt => opt.setName('target').setDescription('The user to unmute').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('timeout-user')
            .setDescription('Manually put a user in timeout immediately')
            .addUserOption(opt => opt.setName('target').setDescription('The user to timeout').setRequired(true))
            .addIntegerOption(opt => opt.setName('minutes').setDescription('How many minutes to timeout them').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('remove-timeout')
            .setDescription('Remove a timeout from a user')
            .addUserOption(opt => opt.setName('target').setDescription('The user to untimeout').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('purge-user')
            .setDescription('Scan and delete recent messages of a user across all channels')
            .addUserOption(opt => opt.setName('target').setDescription('The user whose messages to delete').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('pause-bot')
            .setDescription('Temporarily pause bot detection (0 to resume)')
            .addIntegerOption(opt => opt.setName('minutes').setDescription('Minutes to pause the bot').setRequired(true))
        )
        .addSubcommand(sub => 
            sub.setName('show-logs')
            .setDescription('Show recent spam incidents from today')
        )
        .addSubcommand(sub => 
            sub.setName('status')
            .setDescription('Check if the bot is active and see current settings')
        )
].map(c => c.toJSON());
