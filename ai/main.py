print("Starting the AI pipeline...")

import warnings
warnings.filterwarnings("ignore", category=RuntimeWarning)

try:
    print("Importing modules...")

    from pipeline import run_pipeline
    print("Imported run_pipeline successfully!")

    from summarizer import summarize_text
    print("Imported summarize_text successfully!")

except Exception as e:
    print("Error occurred during import:")
    print(e)

except BaseException as be:
    print("A system-level error occurred:")
    print(be)
