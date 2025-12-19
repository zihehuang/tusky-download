import { Tusky } from "@tusky-io/ts-sdk";
import dotenv from 'dotenv'
require('dotenv').config()
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";


async function retrieveAllData(
  apiKey: string | undefined,
  password: string | undefined,
  outputDir = "./tusky-backup",
) {
  const tusky = new Tusky({ apiKey });


  // Set up encryption if password provided
  if (password) {
    await tusky.addEncrypter({ password });
  }


  // Create output directory
  if (!existsSync(outputDir)) {
    await mkdir(outputDir, { recursive: true });
  }


  // Get all vaults
  const vaults = await tusky.vault.listAll();
  console.log(`Found ${vaults.length} vaults\n`);


  // Process each vault
  for (const vault of vaults) {
    console.log(`Processing vault: ${vault.name}`);
    const vaultDir = `${outputDir}/${vault.name}`;


    if (!existsSync(vaultDir)) {
      await mkdir(vaultDir, { recursive: true });
    }


    // Get all files in vault
    const files = await tusky.file.listAll({ vaultId: vault.id });
    console.log(`  Found ${files.length} files`);


    // Download each file
    // HTTP 425 and network errors can be retried (not covered here)
    for (const file of files) {
      try {
        await tusky.file.download(file.id, 
         { path: `${vaultDir}/${file.name}`});
        console.log(`  ✓ ${file.name}`);
      } catch (error) {
        console.error(`  ✗ ${file.name}: ${error.message}`);
      }
    }


    console.log(`Completed vault: ${vault.name}\n`);
  }


  console.log(`All data retrieved to: ${outputDir}`);
}

await retrieveAllData(process.env.API_KEY, process.env.VAULT_PASSWORD);
